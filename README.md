# Passy Provider for Pi

Official Passy maintained provider extension for [Pi](https://pi.dev). Access Kilo Gateway models with free-model support, browser authentication, and organization accounts.

## Features

- Use Passy Wallet models without signing in
- Sign in to access the full model catalog
- Expose Passy reasoning variants through Pi thinking levels
- Route Streaming, Toolcalls with OpenAI and Anthropic compatible models through the compatible Passy.ai endpoint

## Prerequisites

Install [Pi](https://pi.dev), the coding agent CLI:

```bash
npm install -g --ignore-scripts @earendil-works/pi-coding-agent
```

## Installation

```bash
pi install git:github.com/passy-ai/passy-pi-provider
```

## Usage

Start Pi as usual:

```bash
pi
```

To access all models, setup your key in Pi, to create a key login to your [Passy](https://dash.passy.ai) account.
```
export PASSY_API_KEY=#YOURPASSYKEY 
```

and add it to your .zsh config for persistence across all your terminal windows.
