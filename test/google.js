const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");

describe("Sign In Test", function () {

    it("Should Success Sign In to belajarbareng", async function () {
        const driver = await new Builder().forBrowser("chrome").build();
        await driver.get("https://belajar-bareng.onrender.com/");

        let username = await driver.findElement({id : "username"});
        let password = await driver.findElement({id : "password"});
        let signIn = await driver.findElement({id : "sign-in-submit"});

        await username.sendKeys("belajarbareng");
        await password.sendKeys("belajarbareng");
        await signIn.click();

        let title = await driver.getTitle();
        assert.strictEqual(title, "User Management");

        await driver.sleep(3000)
        await driver.quit();
    });
/*
    it("Should Success Opem Add User Page", async function () {
        const driver = await new Builder().forBrowser("chrome").build();

        
        let username = await driver.findElement({id : "username"});
        let password = await driver.findElement({id : "password"});
        let signIn = await driver.findElement({id : "sign-in-submit"});

        await username.sendKeys("belajarbareng");
        await password.sendKeys("belajarbareng");
        await signIn.click();

        let addUser = await driver.findElement({id : "add-user-button"});
        await addUser.click();

        let userAdd = await driver.wait(
            until.elementLocated(
                By.xpath("//*[@id='add-users-title']")
            ),
            10000
        )

        assert.strictEqual(
            await userAdd.isDisplayed(),
            true
        );

        await driver.sleep(3000)
        await driver.quit();
    });

    // it("Should Success Add User", async function () {
    //     const idNumber = Math.floor(Math.random()*1000);
    //     const idAge = Math.floor(Math.random()*100);

    //     let userId = await driver.findElement({id : "userId"});
    //     let userAge = await driver.findElement({id : "userAge"});

    //     await userId.sendKeys(`Nama${(idNumber)}`);
    //     await userAge.sendKeys(idAge);

    //     await driver.sleep(3000)
    //     await driver.quit();
    // });
*/
});

describe("Add User Test", function () {
it("Should Open Add User", async function () {
        const driver = await new Builder().forBrowser("chrome").build();
        await driver.get("https://belajar-bareng.onrender.com/");

        let username = await driver.findElement({id : "username"});
        let password = await driver.findElement({id : "password"});
        let signIn = await driver.findElement({id : "sign-in-submit"});

        await username.sendKeys("belajarbareng");
        await password.sendKeys("belajarbareng");
        await signIn.click();

        await driver.sleep(500);

        let addUser = await driver.findElement({id : "add-user-button"});
        await addUser.click();

        const idName = `Nama${(String.fromCharCode(Math.floor(Math.random() * (122 - 97) + 97)))}${(String.fromCharCode(Math.floor(Math.random() * (122 - 97) + 97)))}`;
        const idAge = Math.floor(Math.random()*100);

        let userId = await driver.findElement({id : "add-username"});
        let userAge = await driver.findElement({id : "add-user-age"});
        let submitUser = await driver.findElement({id : "submit-new-user"});

        await userId.sendKeys(idName);
        await userAge.sendKeys(idAge);
        await submitUser.click();

        await driver.sleep(1000);

        let userAdded = await driver.wait(
            until.elementLocated(
                By.xpath("//*[@id='success-added']")
            ),
            10000
        )

        assert.strictEqual(
            await userAdded.isDisplayed(),
            true
        );

        await driver.sleep(3000);
        await driver.quit();
    });
});