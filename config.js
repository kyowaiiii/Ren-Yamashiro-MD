import { watchFile, unwatchFile } from 'fs'
import chalk from 'chalk'
import { fileURLToPath } from 'url'
import moment from 'moment-timezone'

let wktuwib = moment.tz('Asia/Jakarta').format('HH:mm:ss') + ' WIB';
let wktuwita = moment.tz('Asia/Makassar').format('HH:mm:ss') + ' WITA';
let wktuwit = moment.tz('Asia/Jayapura').format('HH:mm:ss') + ' WIT';
global.gabung = wktuwib + '\n' + wktuwita + '\n' + wktuwit;
let d = new Date(new Date + 3600000)
let locale = 'id'

let weton = ['Pahing', 'Pon', 'Wage', 'Kliwon', 'Legi'][Math.floor(d / 84600000) % 5]
let week = d.toLocaleDateString(locale, { weekday: 'long' })
let date = d.toLocaleDateString(locale, {
  day: 'numeric',
  month: 'long',
  year: 'numeric'
});

const more = String.fromCharCode(8206)
const readMore = more.repeat(4001)

global.pairing = '6289653906415'
global.owner = [['6285189262321', 'senna', true]]
global.mods = []
global.prems = []
global.nomorbot = '6289653906415'
global.nomorown = '6285189262321'

global.readMore = readMore
global.author = 'senna'
global.namebot = 'Ren Yamashiro MD'
global.wm = 'Ren Yamashiro MD'
global.watermark = wm
global.botdate = `𝖽𝖺𝗍𝖾: ${week} ${date}\n𝗍𝗂𝗆𝖾: ${wktuwib}`
global.bottime = `𝗍 𝗂 𝗆 𝖾 : ${wktuwib}`
global.stickpack = `Senna`
global.stickauth = `Senna X Ren`
global.week = `${week} ${date}`
global.wibb = `${wktuwib}`

global.sig = 'https://www.instagram.com/zyyprib'
global.sgh = 'https://github.com/ZyyDeveloper1'
global.sgc = 'https://whatsapp.com/channel/0029Vb1yiAU30LKNWGbJXl2r'
global.sgw = '-'
global.sdc = '-'
global.sfb = 'https://www.facebook.com/'
global.snh = 'https://www.instagram.com/-'

global.pdana = '085189262321'
global.qris = ''
global.psaweria = 'https://saweria.co/'

global.wait = 'Please Wait...'
global.eror = 'Error!'

global.APIs = {
  ryzumi: 'https://api.ryzumi.net',

}

global.APIKeys = {
  // 'https://website': 'apikey'
}

global.thumb = 'https://files.catbox.moe/qk6i0u.jpg' 
global.thumb2 = 'https://files.catbox.moe/qk6i0u.jpg'
global.thumbbc = 'https://files.catbox.moe/qk6i0u.jpg' 
global.giflogo = 'https://files.catbox.moe/qk6i0u.jpg'
global.thumblvlup = 'https://files.catbox.moe/qk6i0u.jpg'

global.dpptx = 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
global.ddocx = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
global.dxlsx = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
global.dpdf = 'application/pdf'
global.drtf = 'text/rtf'
global.djson = 'application/json'

global.dmenut = 'ଓ═┅═━–〈' 
global.dmenub = '┊↬'
global.dmenub2 = '┊' 
global.dmenuf = '┗––––––––––✦' 

global.dashmenu = '┅━━━═┅═❏ *ღ *DASHBOARD* ღ* ❏═┅═━━━┅'
global.cmenut = '❏––––––『'     
global.cmenuh = '』––––––'        
global.cmenub = '┊❀'            
global.cmenuf = '┗━═┅═━––––––๑\n'  
global.cmenua = '\n⌕ ❙❘❙❙❘❙❚❙❘❙❙❚❙❘❙❘❙❚❙❘❙❙❚❙❘❙❙❘❙❚❙❘ ⌕\n     ' 
global.pmenus = '┊'        

global.htki = '––––––『' 
global.htka = '』––––––' 
global.lopr = 'Ⓟ' 
global.lolm = 'Ⓛ' 
global.htjava = '⫹⫺'   
global.hsquere = ['⛶', '❏', '⫹⫺']

global.multiplier = 0

let file = fileURLToPath(import.meta.url)
watchFile(file, () => {
  unwatchFile(file)
  console.log(chalk.redBright("Update 'config.js'"))
  import(`${file}?update=${Date.now()}`)
})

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
 https://whatsapp.com/channel/0029Vb1yiAU30LKNWGbJXl2r
 
⤿ֵ https://whatsapp.com/channel/0029Vb7RdjHCBtxFJ1M6Tz32 
*/