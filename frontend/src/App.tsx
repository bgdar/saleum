import { Title } from '@solidjs/meta';
import { Loading } from 'solid-js';
import { paths, Router } from './router';
import './App.css';

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <Title>Solid App</Title>
          <nav class="bg-slate-800 p-4">
       <p> Navbar component lainya </p> 
          </nav>
          <Loading fallback={


            <Loading />


          }>


            {props.children}
          </Loading>




          <footer >
          asas
          </footer>
        </>
      )}
    </Router>
  );
}
