# Git Practice

Learning Git fundamentals.

Topics:
- Repository initialization
- Staging
- Commits

161: Git Fundamentals
======================================================
1. What is Git?
Git is a distributed version control system that tracks changes to files over time.

command 1: git status
=====================================================

Shows the current state of your files.

It helps you determine which files are untracked, modified, staged, or ready to commit.

Command 2: git add
===============================
cmd: git add README.md
Stages the current changes to README.md

To stage all changes in the current directory and its subdirectories:
cmd: git add .

Remember: git add doesn't create a commit. It prepares changes for the next commit.

Command 3: git commit
==============================
cmd: git commit -m "Add initial README"

Creates a commit containing the staged changes.

A commit represents a recorded point in your project's history.

The -m option lets you provide a commit message.



9. Useful Git Commands for Everyday Development


| Command | Purpose |
|---|---|
| `git --version` | Check the installed Git version |
| `git init` | Initialize a repository |
| `git status` | Inspect current changes |
| `git add filename` | Stage a particular file |
| `git add .` | Stage changes under the current directory |
| `git commit -m "message"` | Commit staged changes |
| `git log` | View commit history |
| `git log --oneline` | View compact commit history |
| `git diff` | Inspect unstaged changes |
| `git diff --staged` | Inspect staged changes |
| `git show` | Inspect a particular commit or the latest commit |
| `git config --global --list` | View global Git configuration |