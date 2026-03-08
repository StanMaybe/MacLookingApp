// script.js
document.addEventListener("DOMContentLoaded", () => {
    let button = document.getElementsByClassName("button")[0];
    let counter = document.getElementsByClassName("counter")[0];
    let counter_num = 0;
    let btn_increment = 1;
    function updateCounter() {
        counter.textContent = String(counter_num)
    }
    function clickButton() {
        counter_num += btn_increment;
        updateCounter();
    }
    button.addEventListener("click", clickButton);
    let upgradeOneClicks = document.getElementsByClassName("upgrade1-clicks")[0];
    let upgradeOneCPS = document.getElementsByClassName("upgrade2-cps")[0];
    let upgrade_cost = 50;
    let upgrade_increment = 0;
    function updateUpgrade() {
        upgradeOneClicks.textContent = String(`Upgrade 1: ${upgrade_cost}`);
    }
    function clickUpgrade() {
        if (counter_num >= upgrade_cost) {
            upgrade_increment += 1;
            counter_num -= upgrade_cost;
            upgrade_cost += 50;
            btn_increment += upgrade_increment;
            updateCounter();
            updateUpgrade();

        }
        else {
            alert("Not enough money");
        }

    }
    async function clickCPS() {
        while (true) {

            await new Promise(resolve => setTimeout(resolve, 1000));
            counter_num += btn_increment;
            updateCounter();
        }
    }
    // CPS thingy
    function updateCPS() {
        upgradeOneCPS.textContent = String(`Upgrade 2: ${upgrade_cost}`);
    }
    upgradeOneClicks.addEventListener("click", clickUpgrade);
});

