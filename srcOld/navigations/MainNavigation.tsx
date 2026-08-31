//import liraries
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React, { useEffect } from 'react';
import DateHeure from '../components/DateHeure';
import DateHeure2 from '../components/DateHeure2';
import Section1 from '../components/Section1';
import Section2 from '../components/Section2';
import Section3 from '../components/Section3';
import Section3_2 from '../components/Section3_2';
import Section4 from '../components/Section4';
import Section5 from '../components/Section5';
import Section5_2 from '../components/Section5_2';
import Section6 from '../components/Section6';
import Section6_2 from '../components/Section6_2';
import Section7 from '../components/Section7';
import useAuth from '../utilities/hook/useAuth';
import LoginView from '../views/auth/Login';
import HomeView from '../views/Dashboard';
import TodoContainer from '../views/todo';
import ListMenage from '../views/todo/menage';
import ListMembre from '../views/todo/Membres';

import Sections from '../views/todo/sections';
import Resume from '../components/Resume';
import ListMenage2 from '../views/todo/menage2';
import TodoContainer2 from '../views/todo/todo2';
import ListMenage3 from '../views/todo/menage3';
import TodoContainer3 from '../views/todo/todo3';
import Regle from '../components/Regle';
//import Wuri from '../components/Wuri';
import { LogBox } from 'react-native';
import Section8 from '../components/Section8';
import ErrorL from '../components/Error';

// create a component
const Stack = createNativeStackNavigator();

const MainNavigation = () => {
  const auth = useAuth();
  //console.log('auth :>> ', auth);

  useEffect(() => {
    LogBox.ignoreLogs(['ViewPropTypes will be removed from React Native']);
}, [])


  return (
    
    <Stack.Navigator>
      {auth?.account?.token ? (
        <>
          

          <Stack.Screen name="Règles et conditions"  component={Regle} />
          <Stack.Screen name="Accueil"  component={HomeView} />
          <Stack.Screen name="Identification du ménage"  component={Section1} />
          <Stack.Screen name="Renseignements de controle" component={Section2} />
          <Stack.Screen name="Membres du ménage (1/2)" component={Section3} />
          <Stack.Screen name="Membres du ménage (2/2)" component={Section3_2} />
          <Stack.Screen name="Logement,eau et assainissement" component={Section4} />
          <Stack.Screen name="Moyen d'existence (1/2)" component={Section5} />
          <Stack.Screen name="Moyen d'existence (2/2)" component={Section5_2} />
          <Stack.Screen name="Possession de bien par le ménage (1/2)" component={Section6} />
          <Stack.Screen name="Possession de bien par le ménage (2/2)" component={Section6_2} />
          <Stack.Screen name="Accès aux services sociaux de base"  component={Section7} />
          <Stack.Screen name="Généralités sur le ménage"  component={Section8} />

          <Stack.Screen name="Localités" component={TodoContainer} />
          <Stack.Screen name="Edition" component={TodoContainer2} />
          <Stack.Screen name="Ménages envoyés" component={TodoContainer3} />

          <Stack.Screen name="Ménages Pré-identifiés" component={ListMenage} />
          
          <Stack.Screen name="Ménages Pré-identifiés, enquetés et envoyés" component={ListMenage3} />
          <Stack.Screen name="Listing des erreurs" component={ErrorL} />
          <Stack.Screen name="Ménages Pré-identifiés et enquetés" component={ListMenage2} />
          <Stack.Screen name="Liste des membres" component={ListMembre} />
          <Stack.Screen name="Sections" component={Sections} />
          <Stack.Screen name="Recapitulatif des données saisies" component={Resume} />
          <Stack.Screen name="Date et heure de début d'enrégistrement" component={DateHeure} />
          <Stack.Screen name="Date et heure de fin d'enrégistrement" component={DateHeure2} />

        </>
      ) : (

        <Stack.Screen name="Connection" component={LoginView} />
      )}
    </Stack.Navigator>
  );
};

export default MainNavigation;
