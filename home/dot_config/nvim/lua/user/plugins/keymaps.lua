return {
	{
		"tpope/vim-unimpaired",
		event = { "BufReadPost", "BufAdd", "BufNewFile" },
		config = function()
			-- remove keymap for urlview.nvim
			vim.cmd("silent! xunmap [uu")
			vim.cmd("silent! xunmap ]uu")
			vim.cmd("silent! nunmap [uu")
			vim.cmd("silent! nunmap ]uu")
			vim.cmd("silent! xunmap [uU")
			vim.cmd("silent! xunmap ]uU")
			vim.cmd("silent! nunmap [uU")
			vim.cmd("silent! nunmap ]uU")
		end,
	},
	{
		"tpope/vim-rsi",
		event = { "InsertEnter", "CmdlineEnter" },
	},
	{
		"folke/which-key.nvim",
		event = { "VeryLazy" },
		keys = {
			{
				"<C-/>",
				function()
					require("which-key").show({ keys = " " })
				end,
				desc = "Show keymap of space bar",
			},
		},
		opts = {
			preset = "helix",
			plugins = {
				marks = false,
				registers = true,
				presets = {
					operators = false,
					motions = false,
					text_objects = false,
					windows = false,
					nav = false,
					z = false,
					g = false,
				},
			},
			triggers = {
				{ " ", mode = { "n", "x" } },
				{ "cr", mode = { "n", "x" } },
			},
			icons = {
				rules = false,
			},
			---@type wk.Win.opts
			win = {
				border = "single",
			},
			spec = {
				{
					"<space>c",
					group = "cmdline",
					icon = "",
					mode = { "n", "x" },
				},
				{ "<space>d", group = "debug", icon = "󰃤" },
				{
					"<space>f",
					group = "file",
					icon = "󰈔",
					mode = { "n", "x" },
				},
				{ "<space>m", group = "mark", icon = "" },
				{ "<space>n", group = "notice", icon = "" },
				{ "<space>p", group = "package", icon = "" },
				{
					"<space>r",
					group = "refactor",
					icon = "",
					mode = { "n", "x" },
				},
				{
					"<space>s",
					group = "search",
					icon = "",
					mode = { "n", "x" },
				},
				{ "<space>t", group = "test", icon = "󰙨" },
				{ "<space>tc", group = "coverage" },
				{
					"<space>v",
					group = "version",
					icon = "",
					mode = { "n", "x" },
				},
				{ "<space>y", group = "yank", icon = "" },
				{ "cr", group = "coerce", icon = "" },
			},
		},
	},
}
