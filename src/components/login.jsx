
import { useState } from "react";

function Login(){
  const[nom,setnom]=useState('');
  const[email,setemail]=useState('');
  const[password,setpassword]=useState('');
  const[cnfpass,setcnfpass]=useState('');

  const handelsubmit= (e)=>{
    e.preventdefault();

    if (!nom || !email|| !password|| !cnfpass){
      alert('veuillez remplir tous les champs');
      return;
    }
    if(password !== cnfpass){
      alert('les mots de pas doit etres identique');
      return;
    }
    fetch("http://localhost:3000/users", {
      method: 'POST',
      headers: {
          "Content-Type": "application/json"
      },
      body: JSON.stringify({
          nom: nom,
          email: email,
          password: password
      })
  })
  .then(res => res.json())
  .then(data => {
      alert('Inscription réussie');
  })
  .catch(err => {
      console.log(err);
  });
    console.log(nom);
    console.log(email);
    console.log(password);
    console.log(cnfpass);

  };

  
  return(
    <div>
      <h1>formulaire d'inscription</h1>
      <div>
        <form onSubmit={handelsubmit}>
          <div>
            <label >nom complet :</label><br />
            <input type="text" placeholder="entrer votre nom complet"  value={nom} onChange={(e)=>setnom(e.target.value)}/>
          </div>

        <div>
          <label>Adresse email :</label>
          <input type="email" placeholder="Entrez votre email" value={email} onChange={(e)=>setemail(e.target.value)} />
        </div>

        <div>
          <label>Mot de passe :</label>
          <input type="password" placeholder="Entrez votre mot de passe" value={password}  onChange={(e)=>setpassword(e.target.value)} />
        </div>

        <div>
          <label>Confirmation du mot de passe :</label>
          <input type="password" placeholder="Confirmez votre mot de passe" value={cnfpass} onChange={(e)=>setcnfpass(e.target.value)} />
        </div>

        <button type="submit">S'inscrire</button>

        </form>
      </div>

    </div>

  );
}




















export default Login;