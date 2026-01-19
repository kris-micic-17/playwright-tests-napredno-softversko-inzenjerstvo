module.exports = {
  default: {
    require: [
      'step-definitions/**/*.ts',
      'support/**/*.ts'
    ],
    requireModule: ['ts-node/register'],
    paths: ['features/**/*.feature'],
    retry: process.env.RETRIES ? Number(process.env.RETRIES) : 0,
    timeout: 60 * 1000,

    format: [
      'summary',
      'progress-bar',
      'html:reports/cucumber.html',
      'json:reports/cucumber.json'
    ],
    publishQuiet: true,
     worldParameters: {
      headless: process.env.HEADLESS !== 'false',
      browser: process.env.BROWSER || 'chromium'
    }
  }
};

