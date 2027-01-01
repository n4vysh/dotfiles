---
icon: lucide/file-code
tags:
    - Keybindings
    - Neovim
---

# Neovim

| Keys         | Description                        | Mode         | Plugin                  | Inspired by |
| :----------- | :--------------------------------- | :----------- | :---------------------- | :---------- |
| `<C-/>`      | Show custom keymaps                | **n**        | [which-key.nvim]        |             |
| `<C-p>`      | Find files                         | **n**        | [Telescope]             | [Zed]       |
| `<C-k>`      | Command line                       | **n**        |                         |             |
| `<C-h>`      | Start substitution                 | **n**, **v** |                         | [Zed]       |
| `<C-v>`      | Paste from clipboard               | **i**        |                         | [Zed]       |
| `<C-t>`      | Translate word under cursor        | **n**        | [translate-shell.vim]   |             |
| `<C-t>`      | Translate text in visual selection | **v**        | [translate-shell.vim]   |             |
| `<C-c><C-c>` | Send commands                      | **x**        | [vim-slime]             |             |
| `<Tab>`      | Indent selection                   | **v**        |                         |             |
| `<S-Tab>`    | Unindent selection                 | **v**        |                         |             |
| `<M-o>`      | Expand syntax selection            | **v**        |                         |             |
| `<M-i>`      | Shrink syntax selection            | **v**        |                         |             |
| `ga`         | Align text                         | **x**, **n** | [vim-easy-align]        |             |
| `gt`         | Split or join syntax node          | **n**        | [treesj]                |             |
| `gC`         | Open color picker                  | **n**        | [minty]                 |             |
| `gx`         | Open URL or search browser         | **n**, **v** | [open-browser.vim]      |             |
| `g/`         | Search forward in the range        | **v**        |                         |             |
| `g?`         | Search backward in the range       | **v**        |                         |             |
| `g<C-d>`     | Open database UI                   | **n**        | [vim-dadbod-ui]         |             |
| `g<C-p>`     | Preview Markdown                   | **n**        | [markdown-preview.nvim] |             |

## Buffer

| Keys          | Description                             | Mode  | Plugin     | Inspired by |
| :------------ | :-------------------------------------- | :---- | :--------- | :---------- |
| `g<C-e>`      | Reload current buffer (discard changes) | **n** |            |             |
| `gq`          | Delete current buffer                   | **n** | [vim-bbye] |             |
| `gQ`          | Delete all buffers                      | **n** | [vim-bbye] |             |
| `g<C-q>`      | Delete current buffer without save      | **n** | [vim-bbye] |             |
| `g<C-n>`      | Create new buffer                       | **n** |            |             |
| `g<C-w><C-n>` | New buffer in vertical split            | **n** |            |             |
| `<C-q>`       | Quit Neovim                             | **n** |            |             |
| `<C-w><C-q>`  | Quit without writing                    | **n** |            |             |
| `g<C-u>`      | Toggle undo tree                        | **n** | [undotree] |             |

## Coerce

| Keys  | Description          | Mode  | Plugin        | Inspired by |
| :---- | :------------------- | :---- | :------------ | :---------- |
| `crc` | Coerce to camelCase  | **n** | [vim-abolish] |             |
| `crp` | Coerce to PascalCase | **n** | [vim-abolish] |             |
| `crs` | Coerce to snake_case | **n** | [vim-abolish] |             |
| `cru` | Coerce to UPPER_CASE | **n** | [vim-abolish] |             |
| `crk` | Coerce to kebab-case | **n** | [vim-abolish] |             |

## Comment

| Keys  | Description                    | Mode         | Plugin         | Inspired by |
| :---- | :----------------------------- | :----------- | :------------- | :---------- |
| `gc`  | Toggle comment                 | **n**, **x** | [Comment.nvim] |             |
| `gcc` | Toggle line comment            | **n**        | [Comment.nvim] |             |
| `gco` | Insert comment after line      | **n**        | [Comment.nvim] |             |
| `gcO` | Insert comment before line     | **n**        | [Comment.nvim] |             |
| `gcA` | Comment at end of line         | **n**        | [Comment.nvim] |             |
| `gcg` | Generate documentation comment | **n**        | [neogen]       |             |

## Cmdline

| Keys        | Description                 | Mode         | Plugin              | Inspired by |
| :---------- | :-------------------------- | :----------- | :------------------ | :---------- |
| `<space>cd` | Delete matching lines       | **n**, **v** | [live-command.nvim] |             |
| `<space>ck` | Keep matching lines         | **n**, **v** | [live-command.nvim] |             |
| `<space>cs` | Sort lines                  | **n**, **v** | [live-command.nvim] |             |
| `<space>cu` | Sort unique lines           | **n**, **v** | [live-command.nvim] |             |

## Dashboard

| Keys | Description  | Mode  | Plugin        | Inspired by |
| :--- | :----------- | :---- | :------------ | :---------- |
| `e`  | New file     | **n** | [snacks.nvim] |             |
| `f`  | Find files   | **n** | [snacks.nvim] |             |
| `s`  | Search text  | **n** | [snacks.nvim] |             |
| `r`  | Recent files | **n** | [snacks.nvim] |             |
| `l`  | Last session | **n** | [snacks.nvim] |             |
| `q`  | Quit         | **n** | [snacks.nvim] |             |

## Debug

| Keys        | Description        | Mode  | Plugin                  | Inspired by |
| :---------- | :----------------- | :---- | :---------------------- | :---------- |
| `<space>db` | Toggle breakpoint  | **n** | [nvim-dap]              |             |
| `<space>dc` | Continue debugging | **n** | [nvim-dap]              |             |
| `<space>dd` | Toggle debug UI    | **n** | [nvim-dap-ui]           |             |
| `<space>de` | Run expression     | **n** | [nvim-dap-ui]           |             |
| `<space>dh` | Toggle debug hints | **n** | [nvim-dap-virtual-text] |             |
| `<space>di` | Step into          | **n** | [nvim-dap]              |             |
| `<space>do` | Step over          | **n** | [nvim-dap]              |             |
| `<space>dO` | Step out           | **n** | [nvim-dap]              |             |
| `<space>dp` | Pause debugging    | **n** | [nvim-dap]              |             |
| `<space>ds` | Show debug scopes  | **n** | [nvim-dap-ui]           |             |
| `<space>dt` | Stop debugging     | **n** | [nvim-dap]              |             |

## File

| Keys        | Description       | Mode         | Plugin          | Inspired by |
| :---------- | :---------------- | :----------- | :-------------- | :---------- |
| `<space>fm` | Open file manager | **n**, **v** | [yazi.nvim]     |             |
| `<space>ft` | Open file tree    | **n**        | [nvim-tree.lua] |             |

## Goto

| Keys     | Description                    | Mode                | Plugin | Inspired by |
| :------- | :----------------------------- | :------------------ | :----- | :---------- |
| `ge`     | Goto last line                 | **n**, **v**, **o** |        | [Helix]     |
| `gh`     | Goto start of line             | **n**, **v**, **o** |        | [Helix]     |
| `gl`     | Goto end of line               | **n**, **v**, **o** |        | [Helix]     |
| `gs`     | Goto first non blank character | **n**, **v**, **o** |        | [Helix]     |

## LSP

| Keys     | Description                            | Mode  | Plugin                     | Inspired by |
| :------- | :------------------------------------- | :---- | :------------------------- | :---------- |
| `grd`    | Diagnostics panel                      | **n** | [trouble.nvim]             |             |
| `grt`    | Preview type definition                | **n** | [lspsaga.nvim]             |             |
| `grh`    | Toggle inlay hints                     | **n** | [nvim-lspconfig]           |             |
| `gr;`    | Pick symbols in winbar                 | **n** | [dropbar.nvim]             |             |
| `gp`     | Preview references and implementations | **n** | [lspsaga.nvim]             |             |
| `go`     | Toggle symbol outline                  | **n** | [lspsaga.nvim]             |             |
| `K`      | Preview fold or show hover             | **n** | [nvim-ufo], [lspsaga.nvim] |             |
| `<C-s>`  | Show signature help                    | **i** | [nvim-lspconfig]           |             |
| `<C-w>d` | Float diagnostics                      | **n** | [nvim-lspconfig]           |             |
| `<C-c>o` | Open definition preview target         | **n** | [lspsaga.nvim]             |             |

## Mark

| Keys        | Description  | Mode  | Plugin    | Inspired by |
| :---------- | :----------- | :---- | :-------- | :---------- |
| `<space>ma` | Add mark     | **n** | [Harpoon] |             |
| `<space>ml` | List marks   | **n** | [Harpoon] |             |
| `<space>mm` | Search marks | **n** | [Harpoon] |             |

## Matching

| Keys     | Description               | Mode                | Plugin        | Inspired by |
| :------- | :------------------------ | :------------------ | :------------ | :---------- |
| `m`      | Jump to matching word     | **n**, **x**, **o** | [vim-matchup] |             |
| `zm`     | Jump inside matching word | **n**, **x**, **o** | [vim-matchup] |             |

## Motion

| Keys     | Description                    | Mode                | Plugin                                     | Inspired by |
| :------- | :----------------------------- | :------------------ | :----------------------------------------- | :---------- |
| `s`      | Leap to target                 | **n**, **x**, **o** | [leap.nvim]                                |             |
| `S`      | Leap from another window       | **n**               | [leap.nvim]                                |             |
| `]a`     | Next parameter start           | **n**, **x**, **o** | [nvim-treesitter-textobjects]              |             |
| `[a`     | Previous parameter start       | **n**, **x**, **o** | [nvim-treesitter-textobjects]              |             |
| `[f`     | Previous failed test           | **n**               | [neotest]                                  |             |
| `]f`     | Next failed test               | **n**               | [neotest]                                  |             |
| `[c`     | Previous Git hunk              | **n**               | [gitsigns.nvim]                            |             |
| `]c`     | Next Git hunk                  | **n**               | [gitsigns.nvim]                            |             |
| `]b`     | Next buffer                    | **n**               | [bufferline.nvim]                          |             |
| `[b`     | Previous buffer                | **n**               | [bufferline.nvim]                          |             |
| `]m`     | Next function start            | **n**, **x**, **o** | [nvim-treesitter-textobjects]              |             |
| `[m`     | Previous function start        | **n**, **x**, **o** | [nvim-treesitter-textobjects]              |             |
| `]r`     | Next reference                 | **n**               | [vim-illuminate]                           |             |
| `[r`     | Previous reference             | **n**               | [vim-illuminate]                           |             |
| `[s`     | Previous word/selection match  | **n**, **v**        | [vim-asterisk]                             |             |
| `]s`     | Next word/selection match      | **n**, **v**        | [vim-asterisk]                             |             |
| `[t`     | Previous test                  | **n**               | [neotest]                                  |             |
| `]t`     | Next test                      | **n**               | [neotest]                                  |             |
| `[u`     | Previous URL                   | **n**               | [urlview.nvim]                             |             |
| `]u`     | Next URL                       | **n**               | [urlview.nvim]                             |             |
| `]v`     | Next assignment start          | **n**, **x**, **o** | [nvim-treesitter-textobjects]              |             |
| `[v`     | Previous assignment start      | **n**, **x**, **o** | [nvim-treesitter-textobjects]              |             |
| `]w`     | Next outer closing word        | **n**, **x**, **o** | [vim-matchup]                              |             |
| `[w`     | Previous outer opening word    | **n**, **x**, **o** | [vim-matchup]                              |             |
| `[;`     | Go to start of current context | **n**               | [dropbar.nvim]                             |             |
| `];`     | Select next context            | **n**               | [dropbar.nvim]                             |             |
| `]]`     | Next block start               | **n**, **x**, **o** | [nvim-treesitter-textobjects]              |             |
| `[[`     | Previous block start           | **n**, **x**, **o** | [nvim-treesitter-textobjects]              |             |
| `]<C-t>` | Next `TODO` comment            | **n**               | [`todo-comments.nvim`][todo-comments.nvim] |             |
| `[<C-t>` | Previous `TODO` comment        | **n**               | [`todo-comments.nvim`][todo-comments.nvim] |             |
| `]<Tab>` | Move buffer right              | **n**               | [bufferline.nvim]                          |             |
| `[<Tab>` | Move buffer left               | **n**               | [bufferline.nvim]                          |             |

## Multicursor

| Keys    | Description      | Mode         | Plugin             | Inspired by |
| :------ | :--------------- | :----------- | :----------------- | :---------- |
| `<C-n>` | Select matches   | **n**, **x** | [vim-visual-multi] |             |
| `<M-j>` | Add cursor below | **n**        | [vim-visual-multi] |             |
| `<M-k>` | Add cursor up    | **n**        | [vim-visual-multi] |             |

## Notice

| Keys        | Description    | Mode  | Plugin        | Inspired by |
| :---------- | :------------- | :---- | :------------ | :---------- |
| `<space>nd` | Dismiss notice | **n** | [nvim-notify] |             |
| `<space>nn` | View notice    | **n** | [noice.nvim]  |             |

## Package

| Keys        | Description     | Mode  | Plugin       | Inspired by |
| :---------- | :-------------- | :---- | :----------- | :---------- |
| `<space>pp` | Open plugins UI | **n** | [lazy.nvim]  |             |
| `<space>pt` | Open tools UI   | **n** | [mason.nvim] |             |

## Refactor

| Keys        | Description            | Mode  | Plugin             | Inspired by |
| :---------- | :--------------------- | :---- | :----------------- | :---------- |
| `<space>rc` | Remove debug prints    | **n** | [refactoring.nvim] |             |
| `<space>rp` | Print debug location   | **n** | [refactoring.nvim] |             |
| `<space>rv` | Print variable         | **n** | [refactoring.nvim] |             |
| `<space>rv` | Print selection        | **x** | [refactoring.nvim] |             |
| `<space>rr` | Search and replace     | **n** | [grug-far.nvim]    |             |
| `<space>rr` | Replace from selection | **v** | [grug-far.nvim]    |             |

## Save

| Keys     | Description            | Mode  | Plugin | Inspired by |
| :------- | :--------------------- | :---- | :----- | :---------- |
| `<C-s>`  | Save the current file  | **n** |        |             |
| `g<C-s>` | Save all changed files | **n** |        |             |

## Search

| Keys        | Description         | Mode         | Plugin         | Inspired by |
| :---------- | :------------------ | :----------- | :------------- | :---------- |
| `<space>sb` | Search buffers      | **n**        | [Telescope]    |             |
| `<space>sd` | Search dotfiles     | **n**        | [Telescope]    |             |
| `<space>sh` | Search help         | **n**        | [Telescope]    |             |
| `<space>sk` | Search keymaps      | **n**        | [Telescope]    |             |
| `<space>sp` | Search pickers      | **n**        | [Telescope]    |             |
| `<space>sr` | Search recent files | **n**        | [Telescope]    |             |
| `<space>ss` | Search text         | **n**        | [Telescope]    |             |
| `<space>su` | Search URLs         | **n**        | [urlview.nvim] |             |
| `<space>sw` | Search current word | **n**        | [Telescope]    |             |
| `<space>sw` | Search selection    | **v**        | [Telescope]    |             |

## Snippet

| Keys    | Description                  | Mode         | Plugin    | Inspired by |
| :------ | :--------------------------- | :----------- | :-------- | :---------- |
| `<C-k>` | Expand or jump in snippet    | **i**, **s** | [LuaSnip] |             |
| `<C-l>` | Previous snippet placeholder | **i**, **s** | [LuaSnip] |             |

## Surround

| Keys  | Description            | Mode  | Plugin          | Inspired by |
| :---- | :--------------------- | :---- | :-------------- | :---------- |
| `yz`  | Add surround to motion | **n** | [nvim-surround] |             |
| `yzz` | Surround current line  | **n** | [nvim-surround] |             |
| `gz`  | Surround selection     | **x** | [nvim-surround] |             |
| `dz`  | Delete surround        | **n** | [nvim-surround] |             |
| `cz`  | Change surround        | **n** | [nvim-surround] |             |

## Swap

| Keys | Description                  | Mode  | Plugin                        | Inspired by |
| :--- | :--------------------------- | :---- | :---------------------------- | :---------- |
| `>a` | Swap with next parameter     | **n** | [nvim-treesitter-textobjects] |             |
| `<a` | Swap with previous parameter | **n** | [nvim-treesitter-textobjects] |             |

## Test

| Keys        | Description         | Mode  | Plugin         | Inspired by |
| :---------- | :------------------ | :---- | :------------- | :---------- |
| `<space>tb` | Run tests in file   | **n** | [neotest]      |             |
| `<space>td` | Debug nearest test  | **n** | [neotest]      |             |
| `<space>tg` | Generate Go tests   | **n** | [gotests.nvim] |             |
| `<space>tl` | Run last test       | **n** | [neotest]      |             |
| `<space>to` | Open test output    | **n** | [neotest]      |             |
| `<space>ts` | Toggle test summary | **n** | [neotest]      |             |
| `<space>tt` | Run nearest test    | **n** | [neotest]      |             |

### Coverage

| Keys         | Description           | Mode  | Plugin          | Inspired by |
| :----------- | :-------------------- | :---- | :-------------- | :---------- |
| `<space>tch` | Hide coverage signs   | **n** | [nvim-coverage] |             |
| `<space>tcl` | Load coverage signs   | **n** | [nvim-coverage] |             |
| `<space>tcs` | Show coverage summary | **n** | [nvim-coverage] |             |

## Textobjects

| Keys | Description          | Mode         | Plugin                        | Inspired by |
| :--- | :------------------- | :----------- | :---------------------------- | :---------- |
| `aa` | Around parameter     | **x**, **o** | [nvim-treesitter-textobjects] |             |
| `ia` | Inside parameter     | **x**, **o** | [nvim-treesitter-textobjects] |             |
| `af` | Around function      | **x**, **o** | [nvim-treesitter-textobjects] |             |
| `if` | Inside function      | **x**, **o** | [nvim-treesitter-textobjects] |             |
| `ih` | Select Git hunk      | **x**, **o** | [gitsigns.nvim]               |             |
| `ak` | Around block         | **x**, **o** | [nvim-treesitter-textobjects] |             |
| `ik` | Inside block         | **x**, **o** | [nvim-treesitter-textobjects] |             |
| `im` | Inside matching pair | **x**, **o** | [vim-matchup]                 |             |
| `am` | Around matching pair | **x**, **o** | [vim-matchup]                 |             |
| `av` | Around assignment    | **x**, **o** | [nvim-treesitter-textobjects] |             |
| `iv` | Inside assignment    | **x**, **o** | [nvim-treesitter-textobjects] |             |

## Version

<!-- vale alex.ProfanityLikely = NO -->

| Keys        | Description       | Mode         | Plugin           | Inspired by |
| :---------- | :---------------- | :----------- | :--------------- | :---------- |
| `<space>vd` | Open diff view    | **n**        | [diffview.nvim]  |             |
| `<space>vh` | Open file history | **n**, **v** | [diffview.nvim]  |             |
| `<space>vo` | Open Git link     | **n**, **v** | [gitlinker.nvim] |             |
| `<space>vp` | Preview hunk      | **n**        | [gitsigns.nvim]  |             |
| `<space>vr` | Reset hunk        | **n**        | [gitsigns.nvim]  |             |
| `<space>vy` | Yank Git link     | **n**, **v** | [gitlinker.nvim] |             |

## Yank

| Keys        | Description         | Mode  | Plugin | Inspired by |
| :---------- | :------------------ | :---- | :----- | :---------- |
| `<space>yd` | Yank directory path | **n** |        | [Spacemacs] |
| `<space>yf` | Yank full path      | **n** |        | [Spacemacs] |
| `<space>yr` | Yank relative path  | **n** |        | [Spacemacs] |
| `<space>yy` | Yank filename       | **n** |        | [Spacemacs] |

<!-- vale alex.ProfanityLikely = YES -->

## Zoom

for Neovide

| Keys    | Description | Mode         | Plugin | Inspired by |
| :------ | :---------- | :----------- | :----- | :---------- |
| `<C-=>` | Zoom in     | **n**, **v** |        | [Zed]       |
| `<C-->` | Zoom out    | **n**, **v** |        | [Zed]       |
| `<C-0>` | Reset zoom  | **n**, **v** |        | [Zed]       |

[bufferline.nvim]: https://github.com/akinsho/nvim-bufferline.lua
[Comment.nvim]: https://github.com/numToStr/Comment.nvim
[diffview.nvim]: https://github.com/sindrets/diffview.nvim
[dropbar.nvim]: https://github.com/Bekaboo/dropbar.nvim
[gitlinker.nvim]: https://github.com/ruifm/gitlinker.nvim
[gitsigns.nvim]: https://github.com/lewis6991/gitsigns.nvim
[gotests.nvim]: https://github.com/yanskun/gotests.nvim
[grug-far.nvim]: https://github.com/MagicDuck/grug-far.nvim
[Harpoon]: https://github.com/ThePrimeagen/harpoon
[Helix]: https://helix-editor.com/
[lazy.nvim]: https://github.com/folke/lazy.nvim
[leap.nvim]: https://codeberg.org/andyg/leap.nvim
[live-command.nvim]: https://github.com/smjonas/live-command.nvim
[lspsaga.nvim]: https://github.com/nvimdev/lspsaga.nvim
[LuaSnip]: https://github.com/L3MON4D3/LuaSnip
[markdown-preview.nvim]: https://github.com/iamcco/markdown-preview.nvim
[mason.nvim]: https://github.com/mason-org/mason.nvim
[minty]: https://github.com/nvchad/minty
[neogen]: https://github.com/danymat/neogen
[neotest]: https://github.com/nvim-neotest/neotest
[noice.nvim]: https://github.com/folke/noice.nvim
[nvim-coverage]: https://github.com/andythigpen/nvim-coverage
[nvim-dap]: https://github.com/mfussenegger/nvim-dap
[nvim-dap-ui]: https://github.com/rcarriga/nvim-dap-ui
[nvim-dap-virtual-text]: https://github.com/theHamsta/nvim-dap-virtual-text
[nvim-lspconfig]: https://github.com/neovim/nvim-lspconfig
[nvim-notify]: https://github.com/rcarriga/nvim-notify
[nvim-surround]: https://github.com/kylechui/nvim-surround
[nvim-tree.lua]: https://github.com/nvim-tree/nvim-tree.lua
[nvim-treesitter-textobjects]: https://github.com/nvim-treesitter/nvim-treesitter-textobjects
[nvim-ufo]: https://github.com/kevinhwang91/nvim-ufo
[open-browser.vim]: https://github.com/tyru/open-browser.vim
[refactoring.nvim]: https://github.com/ThePrimeagen/refactoring.nvim
[snacks.nvim]: https://github.com/folke/snacks.nvim
[Spacemacs]: https://www.spacemacs.org/
[Telescope]: https://github.com/nvim-telescope/telescope.nvim
[todo-comments.nvim]: https://github.com/folke/todo-comments.nvim
[translate-shell.vim]: https://github.com/echuraev/translate-shell.vim
[treesj]: https://github.com/Wansmer/treesj
[trouble.nvim]: https://github.com/folke/trouble.nvim
[undotree]: https://github.com/mbbill/undotree
[urlview.nvim]: https://github.com/axieax/urlview.nvim
[vim-abolish]: https://github.com/tpope/vim-abolish
[vim-asterisk]: https://github.com/haya14busa/vim-asterisk
[vim-bbye]: https://github.com/moll/vim-bbye
[vim-dadbod-ui]: https://github.com/kristijanhusak/vim-dadbod-ui
[vim-easy-align]: https://github.com/junegunn/vim-easy-align
[vim-illuminate]: https://github.com/RRethy/vim-illuminate
[vim-matchup]: https://github.com/andymass/vim-matchup
[vim-slime]: https://github.com/jpalardy/vim-slime
[vim-visual-multi]: https://github.com/mg979/vim-visual-multi
[which-key.nvim]: https://github.com/folke/which-key.nvim
[yazi.nvim]: https://github.com/mikavilpas/yazi.nvim
[Zed]: https://zed.dev/
