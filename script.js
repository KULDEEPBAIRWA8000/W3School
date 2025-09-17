function sectionFirst() {
  let languageSection = document.querySelector(".language-section")


  const person1 = [
    {
      Name: "HTML",
      bg1: "#D9EEE1",
      textColor: "#000",
      Text: "The language for building web pages",
      btn1: "Learn HTML",
      btn2: "HTML Reference",
      btn3: "Get Certified",
      tag: "HTML",
      code() {
        return `
        <span class="tagnamecolor" style="color:#ff9999">
          <span class="tagcolor" style="color:#88CCBB">&lt;</span>!DOCTYPE
          <span class="attributecolor" style="color:#ff9999"> html</span>
          <span class="tagcolor" style="color:#88CCBB">&gt;</span>
        </span><br><br>
        <span class="tagnamecolor" style="color:#ff9999">
          <span class="tagcolor" style="color:#88CCBB">&lt;</span>html
          <span class="tagcolor" style="color:#88CCBB">&gt;</span>
        </span><br>
        <span class="tagnamecolor" style="color:#ff9999">
          <span class="tagcolor" style="color:#88CCBB">&lt;</span>head
          <span class="tagcolor" style="color:#88CCBB">&gt;</span>
        </span><br><br>
        <span class="tagnamecolor" style="color:#ff9999">
          <span class="tagcolor" style="color:#88CCBB">&lt;</span>title
          <span class="tagcolor" style="color:#88CCBB">&gt;</span>HTML Tutorial
          <span class="tagnamecolor" style="color:#ff9999">
            <span class="tagcolor" style="color:#88CCBB">&lt;</span>/title
            <span class="tagcolor" style="color:#88CCBB">&gt;</span>
          </span>
        </span><br>
        <span class="tagnamecolor" style="color:#ff9999">
          <span class="tagcolor" style="color:#88CCBB">&lt;</span>/head
          <span class="tagcolor" style="color:#88CCBB">&gt;</span>
        </span><br>
        <span class="tagnamecolor" style="color:#ff9999">
          <span class="tagcolor" style="color:#88CCBB">&lt;</span>body
          <span class="tagcolor" style="color:#88CCBB">&gt;</span>
        </span><br><br>
        <span class="tagnamecolor" style="color:#ff9999">
          <span class="tagcolor" style="color:#88CCBB">&lt;</span>h1
          <span class="tagcolor" style="color:#88CCBB">&gt;</span>
        </span>This is a heading
        <span class="tagnamecolor" style="color:#ff9999">
          <span class="tagcolor" style="color:#88CCBB">&lt;</span>/h1
          <span class="tagcolor" style="color:#88CCBB">&gt;</span>
        </span><br>
        <span class="tagnamecolor" style="color:#ff9999">
          <span class="tagcolor" style="color:#88CCBB">&lt;</span>p
          <span class="tagcolor" style="color:#88CCBB">&gt;</span>
        </span>This is a paragraph.
        <span class="tagnamecolor" style="color:#ff9999">
          <span class="tagcolor" style="color:#88CCBB">&lt;</span>/p
          <span class="tagcolor" style="color:#88CCBB">&gt;</span>
        </span><br><br>
        <span class="tagnamecolor" style="color:#ff9999">
          <span class="tagcolor" style="color:#88CCBB">&lt;</span>/body
          <span class="tagcolor" style="color:#88CCBB">&gt;</span>
        </span><br>
        <span class="tagnamecolor" style="color:#ff9999">
          <span class="tagcolor" style="color:#88CCBB">&lt;</span>/html
          <span class="tagcolor" style="color:#88CCBB">&gt;</span>
        </span>
        `;
      },
    },
    {
      Name: "CSS",
      bg1: "#FFF4A3",
      textColor: "#000",
      Text: "The language for styling web pages",
      btn1: "Learn CSS",
      btn2: "CSS Reference",
      btn3: "Get Certified",
      tag: "CSS",
      code() {
        return `
        <span class="cssselectorcolor" style="color:brown">
     body <span class="cssdelimitercolor" style="color:black">{</span><span class="csspropertycolor" style="color:red"><br>
&nbsp; background-color<span class="csspropertyvaluecolor" style="color:mediumblue"><span class="cssdelimitercolor" style="color:black">:</span> lightblue<span class="cssdelimitercolor" style="color:black">;</span></span><br></span><span class="cssdelimitercolor" style="color:black">}</span><br><br>
h1 <span class="cssdelimitercolor" style="color:black">{</span><span class="csspropertycolor" style="color:red"><br>
&nbsp; color<span class="csspropertyvaluecolor" style="color:mediumblue"><span class="cssdelimitercolor" style="color:black">:</span> white<span class="cssdelimitercolor" style="color:black">;</span></span><br>
&nbsp; text-align<span class="csspropertyvaluecolor" style="color:mediumblue"><span class="cssdelimitercolor" style="color:black">:</span> center<span class="cssdelimitercolor" style="color:black">;</span></span><br></span><span class="cssdelimitercolor" style="color:black">}</span><br><br>p <span class="cssdelimitercolor" style="color:black">{</span><span class="csspropertycolor" style="color:red"><br>&nbsp; font-family<span class="csspropertyvaluecolor" style="color:mediumblue"><span class="cssdelimitercolor" style="color:black">:</span> verdana<span class="cssdelimitercolor" style="color:black">;</span></span><br></span><span class="cssdelimitercolor" style="color:black">}</span> </span>
        `;
      },
    },
    {
      Name: "JAVASCRIPT",
      bg1: "#0D1721",
      textColor: "#fff",
      Text: "The language for programming web pages",
      btn1: "Learn JavaScript",
      btn2: "JavaScript Reference",
      btn3: "Get Certified",
      tag: "JAVASCRIPT",
      code() {
        return `
       
<span class="tagnamecolor" style="color:brown"><span class="tagcolor" style="color:mediumblue">&lt;</span>button<span class="attributecolor" style="color:red"> onclick<span class="attributevaluecolor" style="color:mediumblue">="myFunction()"</span></span><span class="tagcolor" style="color:mediumblue">&gt;</span></span>Click Me!<span class="tagnamecolor" style="color:brown"><span class="tagcolor" style="color:mediumblue">&lt;</span>/button<span class="tagcolor" style="color:mediumblue">&gt;</span></span><br><br>
<span class="tagnamecolor" style="color:brown"><span class="tagcolor" style="color:mediumblue">&lt;</span>script<span class="tagcolor" style="color:mediumblue">&gt;</span></span><span class="jscolor" style="color:black"><br>
<span class="jskeywordcolor" style="color:white">function</span> myFunction() {<br><span class="jsnumbercolor" style="color:red">
</span>     &nbsp; <span class="jskeywordcolor" style="color:mediumblue">let</span> x = document.<span class="jspropertycolor" style="color:black">getElementById</span>(<span class="jsstringcolor" style="color:brown">"demo"</span>);<br><span class="jsnumbercolor" style="color:red">
</span>&nbsp; x.<span class="jspropertycolor" style="color:black">style</span>.<span class="jspropertycolor" style="color:black">fontSize</span> = <span class="jsstringcolor" style="color:brown">"25px"</span>; <br><span class="jsnumbercolor" style="color:red">
</span>&nbsp; x.<span class="jspropertycolor" style="color:black">style</span>.<span class="jspropertycolor" style="color:black">color</span> = <span class="jsstringcolor" style="color:brown">"red"</span>; <br>}<br>
</span><span class="tagnamecolor" style="color:brown"><span class="jspropertycolor" style="color:mediumblue">&lt;</span>/script<span class="jspropertycolor" style="color:mediumblue">&gt;</span></span>
     
        `;
      },
    },


    {
      Name: "Pythan",
      bg1: "#F3ECEA",
      textColor: "#000 ",
      Text: "A popular programming language",
      btn1: "Learn Pythan",
      btn2: "Pythan Reference",
      btn3: "Get Certified",
      tag: "Pythan",
      code() {
        return `
       
<span class="jscolor" style="color:black"><span class="jsnumbercolor" style="color:red">
</span>    <span class="jskeywordcolor" style="color:mediumblue">if</span> <span class="jsnumbercolor" style="color:red">5</span> &gt; <span class="jsnumbercolor" style="color:red">2</span>:<br>&nbsp; print(<span class="jsstringcolor" style="color:brown">"Five is greater than two!"</span>)<span class="jsnumbercolor" style="color:red">
</span>   </span>
     
        `;
      },
    },


    {
      Name: "SQL",
      bg1: "#96D4D4",
      textColor: "#000 ",
      Text: "A popular programming language",
      btn1: "Learn SQL",
      btn2: "SQL Reference",
      btn3: "Get Certified",
      tag: "SQL",
      code() {
        return `
       
<div class="w3-code sqlHigh notranslate green-border" style="height:210px"><span class="sqlcolor" style="color:black"><span class="sqlnumbercolor" style="color:">
</span>   <span class="sqlkeywordcolor" style="color:mediumblue">SELECT</span> * <span class="sqlkeywordcolor" style="color:mediumblue">FROM</span> Customers<br><span class="sqlnumbercolor" style="color:">
</span>   <span class="sqlkeywordcolor" style="color:mediumblue">WHERE</span> Country=<span class="sqlstringcolor" style="color:brown">'Mexico'</span>;<span class="sqlnumbercolor" style="color:">
</span>   </span></div>
     
        `;
      },
    },
  ];



  person1.forEach((topic) => {
    languageSection.innerHTML += `
      <div class="language">
        <div class="language-box" style="background-color:${topic.bg1};">
          <div class="left-language-tag" style="background-color:${topic.bg1};">
            <h1 style="color:${topic.textColor};">${topic.Name}</h1>
            <p style="color:${topic.textColor};">${topic.Text}</p>
            <button>${topic.btn1}</button>
            <button>${topic.btn2}</button>
            <button>${topic.btn3}</button>
          </div>
          <div class="right-language-box">
            <h1>${topic.tag} Example:</h1>
            <div class="language-code">
              ${topic.code()}
            </div>
            <button>Try it Yourself</button>
          </div>
        </div>
      </div>
    `;
  });


}
sectionFirst()


function sectionSecond() {

  person2 = [
    {
      color: " #FFC0C7",
      name: "PHP",
      line: "A web server programming language",
      button:"PHP"
    },

    {
      color: " #FFF4A3",
      name: "jQuery",
      line: "A JS library for developing web pages",
      button:"jQuery"
    },


    {
      color: "#F3ECEA",
      name: "Java",
      line: "A programming language",
      button:"Java"
    },

    {
      color: "#D9EEE1",
      name: "C++",
      line: "A programming language",
      button:"C++"
    },

    {
      color: "#D9EEE1",
      name: "K3.CSS",
      line: "A CSS framework for faster and better responsive web pages",
      button:"K3.CSS"
    },

    {
      color: "#E7E9EB",
      name: "Bootstrap",
      line: "A CSS framework for designing better web pages",
      button:"Bootstrap"
    },
    


  ]

  let programing = document.querySelector(".programing")
  person2.forEach((el) => {
    programing.innerHTML += `
  <div class="pr-box" style="background-color:${el.color};">
         <h1>${el.name}</h1>
         <p>${el.line}</p>
         <button>Learn ${el.button}</button>
     </div>
`;
  })



}


sectionSecond()