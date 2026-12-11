#!/usr/bin/env node


/**
 * A CLI tool to change the git hooks to commands from config
 */
import { setHooksFromConfig, skipInstall } from './simple-git-hooks.js'

if (skipInstall()) {
    process.exit(0)
}

setHooksFromConfig(process.cwd(), process.argv)
    .then(({ isHookChanged }) => {
        if (!isHookChanged) {
            // all configured hooks are set but with same contents, silent success
            return
        }
        console.log('[INFO] Successfully set all git hooks')
    })
    .catch(e => console.log('[ERROR], Was not able to set git hooks. Error: ' + e))
