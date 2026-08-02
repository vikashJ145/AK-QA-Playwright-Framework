class BasePage {

    constructor(page){
        this.page = page;
    }

    async goto(url){
        await this.page.goto(url);
    }

    async click(locator){
        await this.page.locator(locator).click();
    }

    async type(locator, text){
        await this.page.locator(locator).fill(text);
    }

    async select(locator, value){
        await this.page.locator(locator).selectOption(value);
    }

}

module.exports = BasePage;