const mqttapp = {
        options:{},
        topic:"",
        broker:"",
        client:"",
        start:() => {
          mqttapp.client = mqtt.connect(mqttapp.broker, mqttapp.options);
          mqttapp.client.on('connect', mqttapp.onConnect);
          mqttapp.client.on('close', mqttapp.onDisconnect);
          mqttapp.client.on('message', mqttapp.onMessage);
          mqttapp.client.on('error', mqttapp.onError);
        },
        onConnect : ()=> { 
            console.log("-- CONNECTED ... SUBSCRIBING ...");
            mqttapp.client.subscribe(mqttapp.topic, mqttapp.onSubscribe); 
          },
        onDisconnect : ()=> { console.log("-- DISCONNECTED"); },
        onError : (error)=> { console.log("-- ERROR "+error); },
        onSubscribe: (error,response) => { 
          if (!error) {
            console.log("-- SUBSCRIBED ");
          } else {
            console.log("-- SUBSCRIBING ERROR ");
            console.log(error);
            
          } 
        },
        onMessage : (topic, payload, packet)=> { 
          console.log("-- MESSAGE "+payload);
          //console.log("   topic: "+topic);
          //console.log("   payload: "+payload);
          //console.log(packet); 

        },
        pub: (data) => {

        },
      };

function sendAction(e){
    let npuerta=(e.currentTarget.id.substring(3));
    let dest=$("#service").val();
    console.log("Enviando "+("P"+npuerta)+" a "+dest);
    const now = new Date();
    const timestamp = now.toLocaleString(); // usa toLocaleString() para formato local si prefieres
    const payload = `Puerta ${npuerta} ON ${timestamp}`;
    mqttapp.client.publish(dest, payload, {}, (err) => {
        if (err) console.log("-- PUBLISH ERROR", err);
        else console.log("-- PUBLISHED", dest, payload);
    });
    $("#message").text("ENVIADO");
    setTimeout(()=>{
            $("#message").text("----");
        },2000);
}



$( document ).ready(function() {
         console.log("Init ...");
         for (var i=1;i<26;i++) {
                $("#cmd"+i).on( "click", sendAction );
         }
          $("#topic").text("TOPIC");
          $("#data").text("DATA");
          mqttapp.broker = 'wss://mqtt.tcwebservices.com:8443';
          mqttapp.topic = '/patinetes';
          mqttapp.options = {
                      // Clean session
                      clean: true,
                      // connect timeout in ms:
                      connectTimeout: 100000,
                      // Authentication
                      // add a random number for a unique client ID:
                      clientId: 'mqttJsClient-' + Math.floor(Math.random()*1000000) ,
                      // 
                      username: 'tc',
                      password: 'Tomate41'
            }
          mqttapp.start();
    });
