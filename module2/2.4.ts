{
    // generic interface

    interface Developer<T> {
        name: string;
        computer: {
            brand: string;
            model: string;
            releaseDate: number;
        }
        smartWatch : T
        }
    


        type Emilab = {
            brand: string;
            model: string;
            display: string;
        }

        const poorDeveloper : Developer<Emilab> = {
            name: 'Al Mamud Bijoy',
            computer: {
                brand: "Asus",
                model: "ASUS TUF",
                releaseDate: 2020
            },
            smartWatch: {
                brand: "Emilab",
                model: "EMI-L",
                display: "OLED"
            }
            }


        interface AppleWatch{
            brand: string;
            model: string;
            display: string;
            heartTract: boolean;
            sleepTract: boolean;
           }

           const richDeveloper : Developer<AppleWatch> = {
            name: 'Rich Dev',
            computer: {
                brand: "Apple",
                model: "MacBook Pro",
                releaseDate: 2020
            },
            smartWatch: {
                brand: "Apple Watch",
                model: "Apple Watch Series 6",
                display: "OLED",
                heartTract: true,
                sleepTract: true
            }
            }


        }

    // 



    {
        //dynamic generic array

        interface infoDeveloper<T>{
            devName: string;
            company: string;
            computer: {
                brand: string;
                model: string;
                releaseDate: number;
            }
            smartWatch : T
            }


            const activeDeveloper: infoDeveloper<{
                brand: string;
                model: string; 
                display: string;
            }>= {
                devName: 'Al Mamud Bijoy',
                company: 'Microsoft',
                computer: {
                    brand: "Asus",
                    model: "ASUS TUF",
                    releaseDate: 2020
                },
                smartWatch: {
                    brand: "Emilab",
                    model: "EMI-L",
                    display: "OLED"
                }
            }


            const passiveDeveloper: infoDeveloper<{
                brand: string,
                model: string,
                display: string,
                heartTract: boolean,
                sleepTract: boolean,
            }> = {
                devName: 'Rich Dev',
                company: 'Apple',
                computer: {
                    brand: "Apple",
                    model: "MacBook Pro",
                    releaseDate: 2020
                },
                smartWatch: {
                    brand: "Apple Watch",
                    model: "Apple Watch Series 6",
                    display: "OLED",
                    heartTract: true,
                    sleepTract: true
                }
            }


            //
        }
    

        //double generic array

        {
            interface userInfo<UI, UJ>{
                name: string;
                age: number;
                userInfo: UI,
                userJob: UJ
            }

       const userData1: userInfo<
            {email: string;
            phone: number;
            address: string;},

        {designation: string;
            companyName: string;
            salary: number;
            isIncrement: true,
            isDecrement: false,} > =
            
            {
                name: "Al Mamud Bijoy",
                age: 25,
                userInfo: {
                        email: "al.mamud.bijoy@gmail.com",
                        phone: 1234567890,
                        address: "Dhaka"
                    },
                userJob: {
                        designation: "Software Developer",
                        companyName: "Microsoft",
                        salary: 100000,
                        isIncrement: true,
                        isDecrement: false,
                    }
            }


        const userData2 : userInfo<
        {email: string;
        phone: number;
        address: string;},
    
    {designation: string;
        companyName: string;
        salary: number;}> =
    
    {
        name: "Rich Dev",
        age: 25,
        userInfo: {
                email: "rich.dev@gmail.com",
                phone: 1234567890,
                address: "Dhaka"
            },
        userJob: {
                designation: "Software Developer",
                companyName: "Apple",
                salary: 100000,
                
            }
    }

          
        }