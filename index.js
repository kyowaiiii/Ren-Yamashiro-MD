import yargs from 'yargs';
import cfonts from 'cfonts';
import { fileURLToPath } from 'url';
import { join, dirname } from 'path';
import { createRequire } from 'module';
import { createInterface } from 'readline';
import { setupMaster, fork } from 'cluster';
import { watchFile, unwatchFile } from 'fs';

// Setup console output
const { say } = cfonts;
const rl = createInterface(process.stdin, process.stdout);
const __dirname = dirname(fileURLToPath(import.meta.url));
const require = createRequire(__dirname);
const { name, author } = require(join(__dirname, './package.json'));

say('Lightweight\nWhatsApp Bot', { font: 'chrome', align: 'center', gradient: ['red', 'magenta'] });
say(`'${name}' By @${author.name || author}`, { font: 'console', align: 'center', gradient: ['red', 'magenta'] });

console.log('🐾 Starting...'); 

var isRunning = false;

/**
 * Start a js file
 * @param {String} file `path/to/file`
 */
function start(file) {
  if (isRunning) return;
  isRunning = true;

  let args = [join(__dirname, file), ...process.argv.slice(2)];
  say([process.argv[0], ...args].join(' '), { font: 'console', align: 'center', gradient: ['red', 'magenta'] });
  
  setupMaster({ exec: args[0], args: args.slice(1) });
  let p = fork();

  p.on('message', data => {
    console.log('[✅RECEIVED]', data);
    switch (data) {
      case 'reset':
        p.kill(); // Change here
        isRunning = false;
        start(file);
        break;
      case 'uptime':
        p.send(process.uptime());
        break;
      default:
          console.warn('[⚠️ UNRECOGNIZED MESSAGE]', data);
    }
  });

  p.on('exit', (_, code) => {
    isRunning = false;
    console.error('[❗] Exited with code:', code);
    if (code !== 0) {
      console.log('[🔄 Restarting worker due to non-zero exit code...');
      return start(file);
    }
    
    watchFile(args[0], () => {
      unwatchFile(args[0]);
      start(file);
    });
  });

  let opts = yargs(process.argv.slice(2)).exitProcess(false).parse();
  
  if (!opts['test']) {
    if (!rl.listenerCount()) {
      rl.on('line', line => {
        p.emit('message', line.trim());
      });
    }
  }
}

start('main.js');

/* !! JANGANN HAPUSS UBAHHH!!!! GA TERIMA GW! 

   ⤿ֵ 𝖼𝗎𝗍𝖾𝖾 𝗇𝗈𝗍𝖾𝖾!
    ֹ  𝖼𝗋𝖾𝖺𝗍𝗈𝗋 𝖻𝗒 𝗓𝗂𝗍𝖺𝖺 - 𝗆𝖽 .ᐟ
    ╭╮ 𝗃𝖺𝗇𝗀𝖺𝗇 𝖽𝗂 𝗃𝗎𝖺𝗅 𝗌𝖼 𝗇𝗂𝗁! 𝗇𝗒𝖺
 ㅤ ╰╯ 𝖻𝖾𝖻𝖺𝗌 𝗎𝖻𝖺𝗁 𝖺𝗌𝖺𝗅 𝗋𝖾𝗇𝖺𝗆𝖾 𝗍𝗉𝗂 𝗀 𝖻𝗈𝗅𝖾𝗁 𝗇𝗒𝗈𝗅𝗈𝗇𝗀
 
ㅤ   ╭╮ ׁ 𝗌𝗎𝗉𝗉 𝗉𝖺𝗇𝖾𝗅
ㅤ  ╰╯ ׁ 𝗇𝗈𝖽𝖾 20 𝗆𝖺𝗒𝖻𝖾
ㅤ   ╭╮ ׁ 𝖾𝗋𝗋𝗈𝗋? 𝗄𝖺𝗅𝖺𝗎 𝗍𝖺𝗇𝗒𝖺 𝖺𝖽𝗆𝗂𝗇 𝖼𝗁𝖺𝗍
ㅤ  ╰╯ ׁ 𝗍𝖾𝗅𝖾 ⵓ @fitya_taa

ㅤֹ 𓈀⵿✿ 𝗒𝗎𝗄 𝗃𝗈𝗂𝗇𝗇 𝗄𝖺 𝗓𝗂𝗍𝖺𝖺 𝗌𝗍𝗈𝗋𝖾 𝗆𝗎𝗋𝖺𝗁 𝗒𝖺 𝖻𝖺𝗐𝖺𝗁 𝗅𝗂𝗌𝗍 𝗇𝗒𝖺
˒˒ 𝖼𝗎𝗍𝖾𝖾 𝗅𝗂𝗇𝗄 𝗀𝗋𝗈𝗎𝗉 𝗌𝗍𝗈𝗋𝖾'𝗌
⤿ֵ https://chat.whatsapp.com/CoaJ54sY3E3Fe1KWGnetVY?mode=gi_t 
╭╮   
││Ე ֵ 𝖺𝗅𝗅 𝗇𝗈𝗄𝗈𝗌 
││Ე ֵ 𝖺𝗅𝗅 𝗇𝗈𝗄𝗐𝖺
││Ე ֵ 𝖺𝗅𝗅 𝗄𝖾𝖻𝗌𝗈𝗌
││Ე ֵ 𝖺𝗅𝗅 𝗍𝗈𝗉 𝗎𝗉 𝗀𝖺𝗆𝖾
││Ე ֵ 𝖺𝗅𝗅 𝗇𝗈𝗄𝗍𝖾𝗅
││Ე ֵ 𝖺𝗅𝗅 𝗇𝗈𝗄𝗈𝗌 𝖺𝗉𝗅𝗂𝗄𝖺𝗌𝗂 𝗌𝖾𝗆𝗎𝖺
││Ე ֵ 𝗌𝖾𝗐𝖺 𝖻𝗈𝗍
││Ე ֵ 𝗃𝖺𝖽𝗂𝖻𝗈𝗍
││Ე ֵ 𝗉𝗎𝗅𝗌𝖺 - 𝗅𝗂𝗌𝗍𝗋𝗂𝗄 - 𝗄𝗎𝗈𝗍𝖺
╰╯
 ˒˒ 𝖼𝗎𝗍𝖾𝖾 𝗅𝗂𝗇𝗄 𝖼𝗁𝖺𝗇𝗇𝖾𝗅 𝗂𝗇𝖿𝗈 𝗌𝖼 𝖿𝗋𝖾𝖾 2026
⤿ֵ https://whatsapp.com/channel/0029Vb7RdjHCBtxFJ1M6Tz32 
*/
