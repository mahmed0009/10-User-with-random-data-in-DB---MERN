
async function generateTenRandomName() {
    let button = document.querySelector("button")

    let names = ['ahmed', 'hasnain', 'ahsan', 'huzaifa', 'ali', 'hammad', 'hurarah', 'mohsin', 'hassan', 'muneeb']
    let salarys = [45000, 100000, 25000, 69000, 250000, 120000, 80000, 72000, 10000, 95000]
    let langs = ['english', 'urdu', 'hindi', 'chinese', 'Arabic', 'French']
    let cities = ['Islamabad', 'Rawalpindi', 'Karachi', 'Lahore', 'Fasialabad', 'Multan']
    let managerCheck = [true, false]

    button.addEventListener("click", async () => {

        for (let index = 0; index < 10; index++) {
            let nameNo = Math.floor(Math.random() * 10);
            let salaryNo = Math.floor(Math.random() * 10);
            let langNo = Math.floor(Math.random() * 6);
            let cityNo = Math.floor(Math.random() * 6);
            let isManagerNo = Math.floor(Math.random() * 2);
            console.log("10 users with random data are saved in your database")

            fetch('/addUser', {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        name: names[nameNo],
                        salary: salarys[salaryNo],
                        language: langs[langNo],
                        city: cities[cityNo],
                        isManager: managerCheck[isManagerNo]
                    })
                })
        }
    })
}

generateTenRandomName()