export function ThemeScript() {
  const code = `try{var t=localStorage.getItem("theme");if(t==="dark"){document.documentElement.classList.add("dark")}}catch(e){}`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
