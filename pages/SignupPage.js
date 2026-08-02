const BasePage=require("./BasePage");

class SignupPage extends BasePage{

constructor(page){

super(page);

this.gender="#id_gender1";

this.password="#password";

this.days="#days";

this.months="#months";

this.years="#years";

this.first="#first_name";

this.last="#last_name";

this.company="#company";

this.address="#address1";

this.country="#country";

this.state="#state";

this.city="#city";

this.zip="#zipcode";

this.mobile="#mobile_number";

this.create='button[data-qa="create-account"]';

this.continue='a[data-qa="continue-button"]';

this.delete='a[href="/delete_account"]';

}

async fill(data){

await this.click(this.gender);

await this.type(this.password,data.password);

await this.select(this.days,"10");

await this.select(this.months,"5");

await this.select(this.years,"1999");

await this.type(this.first,data.firstName);

await this.type(this.last,data.lastName);

await this.type(this.company,data.company);

await this.type(this.address,data.address);

await this.select(this.country,"India");

await this.type(this.state,data.state);

await this.type(this.city,data.city);

await this.type(this.zip,data.zipcode);

await this.type(this.mobile,data.mobile);

await this.click(this.create);

}

async continue(){

await this.click(this.continue);

}

async deleteAccount(){

await this.click(this.delete);

}

}

module.exports=SignupPage;