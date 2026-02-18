import { createContext, use, useState } from "react";
import runchat from "../config/gemini";


export const Context =createContext();

const ContextProvider =(props) => {

    const [input,setInput]= useState("");
    const [recentPrompt,setRecentPrompt] = useState("");
    const [prevPrompts,setPrevPrompts] = useState([]);
    const [showResult,setShowResult] = useState(false);
    const [loading,setLoading] = useState(false);
    const [resultData,setResultData] = useState("");

    const delayPara=((index,nextword) =>{
             setTimeout(function(){
                 setResultData(prev=>prev+ nextword)
             },75*index)
    })
 
    const newChat =()=>{
        setLoading(false);
        setShowResult(false);

    }

    const onSent=async(prompt)=>{

      setResultData("")
      setLoading(true)
      setShowResult(true)
      let response;
      if(prompt !== undefined){
        response= await runchat(prompt);
        setRecentPrompt(prompt);
      }
      else{
        setPrevPrompts(prev=>[...prev,input]);
        setRecentPrompt(input);
        response =await runchat(input);
      }
    //   setRecentPrompt(input)
    //   setPrevPrompts(prev=>[...prev,input])
    //   const response =await runchat(input)
      let responseArray = response.split("**");
      let newResponse="";
      for(let i=0 ;i<responseArray.length ;i++){
        if(i === 0 || i%2 !==1 ){
            newResponse +=responseArray[i];

        }
        else{
            newResponse +="<b>"+responseArray[i]+"</b>";
        }
      }
      let newResponse2 = newResponse.split("*").join("</br")
      let newResponseArray =newResponse.split(" ");
      for(let i=0 ;i< newResponseArray.length ; i++ ){
        const nextWord=newResponseArray[i];
        delayPara(i,nextWord+" ");

      }
      setResultData(newResponse2)
      setLoading(false)
      setInput("")
      
    }
    //onSent("what is react js")

const contextValue={
      prevPrompts,
      setPrevPrompts,
      onSent,
      setRecentPrompt,
      recentPrompt,
      showResult,
      loading,
      resultData,
      input,
      setInput,
      newChat
      

}

return(
    <Context.Provider value={contextValue}>
        {props.children}
    </Context.Provider>
)
}

export default ContextProvider