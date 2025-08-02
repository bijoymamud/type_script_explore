{
  // function with generics
  const createArray = (params: string): string[] => {
    return [params];
  };

  //create Array with generic
  //dynamic type create korar jonno Generic Array use kora hoy.
  //jokhn ami dynamically params er vitor data pass korbo tokkhn generic array user korbo

  const createArrayWithGeneric = <T>(param: T): T[] => {
    return [param];
  };

  const res1 = createArray("Bangladesh");
  const resGeneric = createArrayWithGeneric<string>("Learn Bangladesh");
  const resGenericObj = createArrayWithGeneric<{ id: number; name: string }>({
    id: 222,
    name: "Mr. Bijoy",
  });
  //
}
