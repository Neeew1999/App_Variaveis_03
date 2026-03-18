import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';

function App(){

  const TEXTO_USUARIO = "Venha para melhor casa de aposta do Brasil";

  const TITULO_PROJETO = "Não perca a chance de apostar na 365 bet";
  const DESCRICAO = "A melhor casa de aposta do Brasil, com os melhores odds e promoções exclusivas para você apostar no seu time do coração. Não perca tempo e venha apostar na 365 bet agora mesmo!";

  const VALOR_MIN = "$100";
  const VALOR_MAX = "$1.000,00";

  const BOTOES = ["$100", "$50", "$20", "$10"];

  return(

    <ScrollView style={{flex:1,backgroundColor:'#3b6cb7'}}>

      <View style={{paddingTop:20}}>

        {/* HEADER */}
        <View style={{
          borderRadius:30,
          padding:20,
          marginHorizontal:20,
          height:230,
          justifyContent:'flex-start'
        }}>

          <View style={{
            flexDirection:'row',
            justifyContent:'space-between',
            alignItems:'center',
            marginBottom:10
          }}>
            <Image
              source={require('./img/user.png')}
              style={{width:40,height:40,borderRadius:20}}
              resizeMode="cover"
            />
            <Image
              source={require('./img/sino.png')}
              style={{width:25,height:25}}
              resizeMode="contain"
            />  
          </View>

          <Text style={{
            color:'white',
            fontSize:16,
            fontWeight:'bold'
          }}>
            {TEXTO_USUARIO}
          </Text>

        </View>

        {/* CARD */}
        <View style={{
          backgroundColor:'#ffffff',
          borderRadius:30,
          padding:25,
          marginTop:-100,
          marginVertical:10,
          marginHorizontal:0,
          width:'100%'
        }}>

          <Image
            source={require('./img/jogador.png')}
            style={{
              width:'100%',
              height:200,
              borderRadius:20,
              marginBottom:20
            }}
            resizeMode="cover"
          />

          <Text style={{
            fontSize:22,
            fontWeight:'bold',
            marginBottom:10
          }}>
            {TITULO_PROJETO}
          </Text>

          <Text style={{
            color:'#687076',
            marginBottom:20
          }}>
            {DESCRICAO}
          </Text>

          <View style={{
            height:10,
            backgroundColor:'#d0d7e2',
            borderRadius:10,
            marginBottom:10
          }}>
            <View style={{
              width:'82%',
              height:'100%',
              backgroundColor:'#075344',
              borderRadius:10
            }}/>
          </View>

          <View style={{
            flexDirection:'row',
            justifyContent:'space-between',
            marginBottom:20
          }}>
            <Text>{VALOR_MIN}</Text>
            <Text>{VALOR_MAX}</Text>
          </View>

          <View style={{
            flexDirection:'row',
            flexWrap:'wrap',
            justifyContent:'space-between'
          }}>

            {BOTOES.map((valor,index)=>(
              <TouchableOpacity
                key={index}
                style={{
                  width:'48%',
                  backgroundColor:'#075344',
                  padding:15,
                  borderRadius:12,
                  marginBottom:10,
                  alignItems:'center'
                }}
              >

                <Text style={{
                  color:'white',
                  fontWeight:'bold',
                  fontSize:18
                }}>
                  {valor}
                </Text>

                <Text style={{color:'white'}}>
                  Aposte!
                </Text>

              </TouchableOpacity>
            ))}

          </View>

        </View>

      </View>

    </ScrollView>

  );
}

export default App;