alias ip='ip -c'
alias httpx=httpx-pd
alias ssh='TERM=xterm-256color ssh'
# enable OSC 8 with --hyperlink option
alias ls='ls --hyperlink'
alias eza='eza -gF --icons --git --time-style long-iso -s Name --hyperlink'
alias fd='fd --hyperlink'
alias rg='rg --hyperlink-format default'
alias trans="rlwrap -a trans"

alias opencode='\
	HERDR_AGENT=opencode \
		nono run --profile opencode --extends codex -- \
			opencode --standalone\
'
alias codex='\
	HERDR_AGENT=codex \
		nono run --profile codex -- \
			codex \
				--no-daemon \
				--sandbox danger-full-access \
				--ask-for-approval on-request \
				-c approvals_reviewer=\"auto_review\"\
'
alias claude='\
	HERDR_AGENT=claude \
		gopass env envs/claude-code \
		nono run --profile claude-code -- \
			claude\
'

source /etc/grc.zsh
