
export default function Login(){
 async function login(e){
  e.preventDefault();
  const email=e.target.email.value;
  const res=await fetch('http://localhost:4000/api/login',{
   method:'POST',
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify({email})
  });
  const data=await res.json();
  localStorage.setItem('token',data.token);
  alert('Giriş edildi');
 }
 return (
  <form onSubmit={login} style={{padding:40}}>
   <h2>Giriş</h2>
   <input name="email" placeholder="Email"/>
   <button>Daxil ol</button>
  </form>
 );
}
