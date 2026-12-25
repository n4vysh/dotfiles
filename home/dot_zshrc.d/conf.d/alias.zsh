alias ip='ip -c'
alias httpx=httpx-pd
if ! [ -f /usr/bin/wslinfo ]; then
	alias ssh='TERM=xterm-256color ssh'
fi
# enable OSC 8 with --hyperlink option
alias ls='ls --hyperlink'
alias eza='eza -gF --icons --git --time-style long-iso -s Name --hyperlink'
alias fd='fd --hyperlink'
alias rg='rg --hyperlink-format default'
alias trans="rlwrap -a trans"

alias opencode="HERDR_AGENT=opencode nono run --profile opencode -- opencode --standalone"

source /etc/grc.zsh
