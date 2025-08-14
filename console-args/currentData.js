const { hideBin } = require("yargs/helpers");
const argv = require("yargs/yargs")(hideBin(process.argv))
  .command(
    "current",
    "Получение текущей даты и времени",
    (yargs) => {
      return yargs.option({
        year: { alias: "y", describe: "Только текущий год" },
        month: { alias: "m", describe: "Только текущий месяц" },
        date: { alias: "d", describe: "Только текущая дата" },
      });
    },
    async (argv) => {
      const now = new Date();
      if (argv.year) console.log(now.getFullYear());
      else if (argv.month) console.log(`${now.getMonth() + 1}`);
      else if (argv.date) console.log(`${now.getDate()}`);
      else console.log(now.toISOString());
    }
  )
  .command(
    "add",
    "Прибавление к текущей дате",
    (yargs) => {
      return yargs
        .options({
          days: { type: "number", alias: "d", describe: "Количество дней" },
          months: {
            type: "number",
            alias: "m",
            describe: "Количество месяцев",
          },
          years: { type: "number", alias: "y", describe: "Количество лет" },
        })
        .check((argv) => {
          if (!argv.days && !argv.months && !argv.years) {
            throw new Error(
              "Укажите хотя бы один аргумент: days, months или years!"
            );
          }
          return true;
        });
    },
    async (argv) => {
      let d = new Date();
      if (argv.days !== undefined) d.setDate(d.getDate() + argv.days);
      if (argv.months !== undefined) d.setMonth(d.getMonth() + argv.months);
      if (argv.years !== undefined) d.setFullYear(d.getFullYear() + argv.years);
      console.log(d.toISOString());
    }
  )
  .command(
    "sub",
    "Вычитание из текущей даты",
    (yargs) => {
      return yargs
        .options({
          days: { type: "number", alias: "d", describe: "Количество дней" },
          months: {
            type: "number",
            alias: "m",
            describe: "Количество месяцев",
          },
          years: { type: "number", alias: "y", describe: "Количество лет" },
        })
        .demandOption(
          ["days", "months", "years"],
          "Укажите хотя бы один аргумент!"
        );
    },
    async (argv) => {
      let d = new Date();
      if (argv.days !== undefined) d.setDate(d.getDate() - argv.days);
      if (argv.months !== undefined) d.setMonth(d.getMonth() - argv.months);
      if (argv.years !== undefined) d.setFullYear(d.getFullYear() - argv.years);
      console.log(d.toISOString());
    }
  )
  .help()
  .strict().argv;
