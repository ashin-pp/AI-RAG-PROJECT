export function parseCommand(input:string){
    let commands=[
        "task",
        "notify",
        "remind",
        "schedule",
        "polls",
        "info",
      ]

    const words=input.split(" ");
    const  mentions=words.filter((x)=>x.startsWith("@")).map((x)=>x.replace("@",""));
    const command=mentions.find((x)=>commands.includes(x));
    const message=words.filter((x)=>!x.startsWith("@")).join(" ")

    return{
        mentions:mentions.filter((x)=>x!==command),
        command,
        message,
    }
}