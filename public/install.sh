#!/usr/bin/env bash
# Installs the Sokmo panel on this server, or updates the one that is here:
#
#   curl -fsSL https://sokmo.io/install.sh | sudo bash
#
# It finds the newest panel release, downloads ops/install.sh of exactly that release from
# https://github.com/sokmo-io/sokmo and runs it. That script checks the signature of all the rest.
# Options go on to it:
#
#   curl -fsSL https://sokmo.io/install.sh | sudo bash -s -- --domain panel.example.com
#
# With --version it takes that release, and with --repo another repository.
set -euo pipefail

stop() {
    printf '\n  %s\n  Nothing has changed on this server.\n\n' "$1" >&2
    exit "${2:-3}"
}

# Prints the tag of the newest panel release, or nothing. The releases of the server agent (agent-v…) are
# in the same repository, so GitHub's own "latest" can be one of those.
newest_release() {
    local page=1 answer status fields tags=''
    while :; do
        answer=$(curl -sS --retry 2 --max-time 30 -w '\n%{http_code}' \
            "https://api.github.com/repos/$1/releases?per_page=100&page=$page") ||
            stop "This server cannot reach api.github.com. Check its network and DNS, then try again."
        status=${answer##*$'\n'}
        [[ $status != 403 && $status != 429 ]] ||
            stop "GitHub answers only a few questions an hour from one address. Try again in an hour, or name the release: --version v1.2.3"
        [[ $status == 200 ]] || stop "GitHub answered with status $status. Try again later."
        # Quotes inside release notes are escaped, so these patterns match only the real fields.
        fields=$(grep -oE '"(tag_name|draft|prerelease)": *("[^"]*"|true|false)' <<<"$answer" || true)
        # Each release has the three of them, in any order.
        tags+=$(awk -F '"' '
            $2 == "tag_name" { tag = $4 }
            $2 == "draft" { draft = /true/ }
            $2 == "prerelease" { early = /true/ }
            NR % 3 == 0 && !draft && !early && tag ~ /^v[0-9]+\.[0-9]+\.[0-9]+$/ { print tag }
        ' <<<"$fields")$'\n'
        (($(grep -c '"tag_name"' <<<"$fields") == 100)) || break
        page=$((page + 1))
    done
    sort -V <<<"$tags" | tail -n 1
}

main() {
    local repo=sokmo-io/sokmo version='' previous='' argument
    # The empty one at the end stands for a value that is missing.
    for argument in "$@" ''; do
        [[ -n $argument || ($previous != --version && $previous != --repo) ]] || stop "$previous needs a value." 2
        case $previous in
            --version) version=$argument ;;
            --repo) repo=$argument ;;
        esac
        previous=$argument
    done
    [[ $EUID == 0 ]] || stop "This needs root. Put sudo before bash: curl -fsSL https://sokmo.io/install.sh | sudo bash" 2
    [[ $repo =~ ^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$ ]] || stop "--repo must look like owner/name." 2
    if [[ -z $version || $version == latest ]]; then
        version=$(newest_release "$repo")
        [[ -n $version ]] || stop "There is no published release of the Sokmo panel yet. See https://sokmo.io/docs/install"
        set -- "$@" --version "$version"
    fi
    [[ $version =~ ^v[0-9]+\.[0-9]+\.[0-9]+([-+][0-9A-Za-z.-]+)?$ ]] || stop "--version must be a release such as v1.2.3." 2

    # Only root can read it. It is not local, because the trap needs it after main.
    installer=$(mktemp)
    trap 'rm -f "$installer"' EXIT
    if ! curl -fsSL --retry 3 --connect-timeout 20 --max-time 120 -o "$installer" \
        "https://raw.githubusercontent.com/$repo/$version/ops/install.sh" || [[ ! -s $installer ]]; then
        stop "Could not download the installer of $version. Is that a release of the panel? Check the network and try again."
    fi
    # The open file stays readable after its name is gone.
    exec 5<"$installer"
    rm -f "$installer"
    trap - EXIT
    # Standard input is this script. The installer asks its questions on the terminal, and it has to be this
    # process: the sudo of Ubuntu 26.04 leaves a child stopped when that reads from the terminal.
    exec bash /dev/fd/5 "$@" </dev/null
}

# In braces, so that a download that was cut off here does nothing either.
{ main "$@"; }
