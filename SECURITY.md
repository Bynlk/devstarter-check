# Security

DevStarter Check is deliberately limited to read-only checks of one project directory.

The CLI does not execute project scripts, install dependencies, or send data over the network. The report is not a security audit. It may include the absolute location of the inspected directory, so review reports before sharing.

If you find a vulnerability, prefer GitHub's private vulnerability reporting feature if available, or request a private contact channel without including exploit details in a public issue. Include the affected version, a minimal reproduction, and suggested mitigation. Never include credentials or secret environment values.

The initial supported release line is 0.1.x.
