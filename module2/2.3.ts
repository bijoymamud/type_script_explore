{
    //

    //generic type

    type GenericArray = Array<number>

    const rollNumber : number [] = [5,6,7];
    const rollNumber2 : GenericArray = [5,6,7];

    const mentors : string[]  = ["Al Mamud Bijoy", "Mohammed Al-Amin", "Ahmed Ali", "Abdullah Al-Mamun"];
    const mentors2 : Array<string> = ["Al Mamud Bijoy", "Mohammed Al-Amin", "Ahmed Ali", "Abdullah Al-Mamun"];


    const friends : string [] = ['Kalam', 'Jodu', 'Modhu'];
    const friends2: Array<string> = ['kalam', 'jodu', 'modhu'];


    const myTeams : string [] = ['Team A', 'Team B', 'Team C'];
    const myTeams2: Array<string> = ['Team A', 'Team B', 'Team C'];

    const addNumber = (num:number, num2:number) : number => num + num2;
    addNumber(10,20);

    

    //for making dynamic generic Array
    type GenericArray2<T> = Array<T>


    const user : GenericArray2<{name: string, age: number}> = [
        {
        name: "Al Mamud Bijoy",
        age: 25,
    },
        {
            name: "Mohammed Al-Amin",
            age: 26,
        }
        

]

    //generic tuple

    const manush = ['Mr.X', 'Mr. Y']
}