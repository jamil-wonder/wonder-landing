# Agent Behavioral Rules

- **Strict File-Reading Enforcement**: Whenever the user requests to copy, reference, or match styling from an existing file, the agent **MUST** read that file's contents before writing any code. Under no circumstances should the agent make guesses, mock styles, or write any code related to the request without executing a `view_file` or `grep_search` call to inspect the target file first.
