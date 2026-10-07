import {createContext, useState} from 'react';
import {
  EMPTY_HOUSEHOLD_CONTEXT,
  normalizeHouseholdContext,
} from '../utilities';
import type {HouseholdContextValue} from '../utilities';
const AuthContext = createContext(null);

// Request pour recuperer les infos du user connecter.
const userData = {};

const AuthProvider = ({children}:any) => {
  const [account, setAccount] = useState(userData ?? null);
  const [ageContext, setAgeContext] = useState('');
  const [prenomCourant, setPrenomCourant] = useState('');
  const [handicapPrincipal,setHandicap]=useState(['1#Aucun handicap'])
  const [raisonSante,setRaisonSante]=useState([])
  const [raisonEducation,setRaisonEducation]=useState([])
  const [menageEnquete,setMenageEnquete]=useState<string[]>([])
  const [numeroOdreCourant, setNumeroOdreCourant] = useState('');

  const [listErreur, setListErreur] = useState<any>([]);
  const [localiteCourante,setLocaliteCourante]=useState({})
  const [menageCourant, setMenageCourant] =
    useState<HouseholdContextValue>({...EMPTY_HOUSEHOLD_CONTEXT});
  const [enqueteurCourant,setEnqueteurCourant]=useState({})
  const [controleurCourant,setControleurCourant]=useState({})

  const [sexeCourant,setSexeCourant]=useState({})


  const [section1,setSection1]=useState({})
  const [section2,setSection2]=useState({})
  const [section3,setSection3]=useState([])
  const [section31,setSection31]=useState({})

  const [section4,setSection4]=useState({})
  const [section5,setSection5]=useState({})
  const [section51,setSection51]=useState({})
  const [section6,setSection6]=useState({})
  const [section61,setSection61]=useState({})
  const [photo,setPhoto]=useState('')
  const [edition,setEdition]=useState('Non')

  const [temp,setTemp]=useState({})
  const [temp1,setTemp1]=useState({})


  const [section7,setSection7]=useState({})

  const [numeroOrdre,setNumeroOrdre]=useState(0)
  

  const [sourceCuisine,setSourceCuisine]=useState('')
  const login = (user: any) => {
    // sockage dans local des info de l'utilisateur connecté
    setAccount(user);
  };

  const age=(ag:string)=>{
      setAgeContext(ag)
  }

  const numeroOrdreEdit=(ag:any)=>{
    setNumeroOdreCourant(ag)
}
  const sourceCuisineEdit=(ag:string)=>{
    setSourceCuisine(ag)
}


  const handicapEdit = (data:any)=>{
       setHandicap(data)
  }
  const listeErreurEdit = (data:any)=>{
    setListErreur(data)
  }
  
  const sexeCourantEdit = (data:any)=>{
    setSexeCourant(data)
}
  const editionEdit = (data:any)=>{
    setEdition(data)
}
  const section1Edit = (data:any)=>{
    setSection1(data)
}


const menageEnqueteEdit = (data:string)=>{
  menageEnquete.push(data)
  setMenageEnquete(menageEnquete)
}

const numeroOrdreCourantEdit = (data:string)=>{
  setNumeroOdreCourant(data)
}

const numeroOrdreCourantNull = ()=>{
  setNumeroOdreCourant('')
}




const photoEdit = (data:any)=>{
  setPhoto(data)
}

const section2Edit = (data:any)=>{
  setSection2(data)
}
const section3Edit = (data:any)=>{
  section3[0]={coupon:section31.couponMenage}

   section3.push({"section31":section31,"section32":data})
  setSection3(section3)

 
}
const section31Edit = (data:any)=>{
  setSection31(data)
}

const prenomCourantEdit = (data:any)=>{
  setPrenomCourant(data)
}

const tempEdit = (data:any)=>{
  setTemp({DebutEnregistrement:temp1,FinEnregistrement:data,coupon:temp1.couponMenage})
}
const temp1Edit = (data:any)=>{
  setTemp1(data)
}

const section4Edit = (data:any)=>{
  setSection4(data)
}

const section51Edit = (data:any)=>{
  setSection51(data)
}
const section61Edit = (data:any)=>{
  setSection61(data)
}
const section5Edit = (data:any)=>{
  setSection5({section51:section51,section52:data,coupon:section51.couponMenage})
}
const section6Edit = (data:any)=>{
  setSection6({section61:section61,section62:data,coupon:section61.couponMenage})
}
const section7Edit = (data:any)=>{
  setSection7(data)
}




  const localiteCouranteEdit = (data:any)=>{
    setLocaliteCourante(data)
    
}
const menageCourantEdit = (data:any)=>{
  setMenageCourant(normalizeHouseholdContext(data))
}
const enqueteurCourantEdit = (data:any)=>{
  setEnqueteurCourant(data)
 
}
const controleurCourantEdit = (data:any)=>{
  setControleurCourant(data)
}




  const raisonSanteEdit = (data:any)=>{
    setRaisonSante(data)
}


const raisonEducationEdit = (data:any)=>{
  setRaisonEducation(data)
}

  const logout = () => {
    // vidage local des info de l'utilisateur connecté
    setAccount(null);
  };
  let valueContext = {
    localiteCourante,
    localiteCouranteEdit,
    menageCourant,
    menageCourantEdit,
    enqueteurCourant,
    enqueteurCourantEdit,
    controleurCourant,
    controleurCourantEdit,
    raisonEducationEdit,
    raisonSanteEdit,
    raisonEducation,
    raisonSante
    ,account,
    login,
    logout,
    age,
    sexeCourant,
    sexeCourantEdit,
    listeErreurEdit,
    listErreur,
    numeroOrdre,
    numeroOrdreEdit,
    handicapPrincipal,
    handicapEdit,
    menageEnqueteEdit,
    menageEnquete,
    ageContext,
    section1,
    section2,
    section3,
    section31,
    section51,
    section61,
    section4,
    section5,
    section6,
    section7,
    section1Edit,
    section2Edit,
    section3Edit,
    photo,
    numeroOrdreCourantEdit,
    numeroOrdreCourantNull,
    numeroOdreCourant,
    photoEdit,
    prenomCourant,
    prenomCourantEdit,
    section31Edit,
    section4Edit,
    section5Edit,
    section51Edit,
    edition,
    editionEdit,
    section6Edit,
    section61Edit,
    section7Edit,
    sourceCuisineEdit,
    temp,
    temp1,
    tempEdit,
    temp1Edit};
  return (
    <AuthContext.Provider value={valueContext}>{children}</AuthContext.Provider>
  );
};

export {AuthProvider, AuthContext};
