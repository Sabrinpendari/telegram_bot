//telegraf
const { Telegraf } = require('telegraf')
const dotenv = require('dotenv')
dotenv.config()
const bot = new Telegraf(process.env.APIKEY )
bot.start((ctx) => {ctx.reply('Welcome to the bot!')})
bot.command('kle',(ctx) => {ctx.reply('bca course with 100 placement.')})
bot.command('link',(ctx) => {ctx.reply('<a href="http://www.klescpdds.edu.in/">KLE Website</a>')})
bot.command('location',(ctx) => {
    ctx.replyWithLocation(16.386,75.114)
})

bot.command('meme',async (ctx) => {
    await ctx.replyWithAnimation('https://media.tenor.com/h7uc7_KPoYIAAAAm/good-morning-good-morning-love.webp')
})
bot.launch()

