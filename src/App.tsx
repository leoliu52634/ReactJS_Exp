import { createContext, useContext, useState, useMemo, useReducer, useCallback} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// @ts-ignore
import { getImageUrl } from './utils.js';
//Use React v19.2 and Vite
/*-------------------------------------------------------------------------------------*/
// @ts-ignore
function Item({ name, isPacked }) {
  let itemContent = name;
  if (isPacked) {
    itemContent = (
      <del>
        {name + " ✅"}
      </del>
    );
  }
  return (
    <li className="item">
      {itemContent}
    </li>
  );
}
/*-------------------------------------------------------------------------------------*/
// @ts-ignore
function Avatar({ person , size }) {
  return (
    <img
      className="avatar"
      src={getImageUrl(person)}
      alt={person.name}
      width={size}
      height={size}
    />
  );
}
/*-------------------------------------------------------------------------------------*/
// This is a simpler example, but you can imagine a more complex object here
type ComplexObject = {
  kind: string
};
// The context is created with `| null` in the type, to accurately reflect the default value.
const Context = createContext<ComplexObject | null>(null);
// The `| null` will be removed via the check in the Hook.
const useGetComplexObject = () => {
  const object = useContext(Context);
  if (!object) { throw new Error("useGetComplexObject must be used within a Provider") }
  return object;
}
/*-------------------------------------------------------------------------------------*/
type Theme = "light" | "dark" | "system";
const ThemeContext = createContext<Theme>("system");
const useGetTheme = () => useContext(ThemeContext);
function MyComponent() {
  const theme = useGetTheme();
  const object = useGetComplexObject();
  return (
    <> {/* 加上這個，紅線直接消失，包裹在一層才可以通過react編譯 */}
    <div>
      <p>Current theme: {theme}</p>
    </div>
    <div>
      <p>Current object: {object.kind}</p>
    </div>
    </>
  )
}
/*-------------------------------------------------------------------------------------*/
interface State {
   count: number
};
type CounterAction =
  | { type: "reset" }
  | { type: "setCount"; value: State["count"] }

const initialState: State = { count: 0 };
function stateReducer(state: State, action: CounterAction): State {
  switch (action.type) {
    case "reset":
      return initialState;
    case "setCount":
      return { ...state, count: action.value };
    default:
      throw new Error("Unknown action");
  }
}
/*-------------------------------------------------------------------------------------*/
function MyButton({ title,disabled }: { title: string; disabled: boolean; }) {
  return (
    <button disabled={disabled}>{title}</button>
  );
}
export function MyApp() {
  return (
    <div>
      <h1>Welcome to my app</h1>
      <MyButton title="I'm a button" disabled={true}/>
    </div>  
  );
}
/*-------------------------------------------------------------------------------------*/
//總輸出
function App() {
  const [count, setCount] = useState(0)
  const [state, dispatch] = useReducer(stateReducer, initialState);
  const [theme, setTheme] = useState<Theme>('dark');
  const addFive = () => dispatch({ type: "setCount", value: state.count + 5 });
  const reset = () => dispatch({ type: "reset" });
  const object = useMemo(() => ({ kind: "complex" }), []);
  const [value, setValue] = useState("Change me");
  const handleChange = useCallback<React.ChangeEventHandler<HTMLInputElement>>((event) =>{
    setValue(event.currentTarget.value);
  },[setValue])
  return (
    <>
    <section>
      <h1>Sally Ride's Packing List</h1>
      <ul>
        <Item 
          isPacked={true} 
          name="Space suit" 
        />
        <Item 
          isPacked={true} 
          name="Helmet with a golden leaf" 
        />
        <Item 
          isPacked={false} 
          name="Photo of Tam" 
        />
      </ul>
    </section>
    <div>
      <Avatar
        size={100}
        person={{ 
          name: 'Katsuko Saruhashi', 
          imageId: 'YfeOqp2'
        }}
      />
      <Avatar
        size={80}
        person={{
          name: 'Aklilu Lemma', 
          imageId: 'OKS67lh'
        }}
      />
      <Avatar
        size={50}
        person={{ 
          name: 'Lin Lanying',
          imageId: '1bX5QH6'
        }}
      />
    </div>
      <Context value={object}>
        <ThemeContext value={theme}>
          <MyComponent />
        </ThemeContext>
      </Context>
      <div>
        <h1>Welcome to my counter</h1>
        <p>Count: {state.count}</p>
        <button onClick={addFive}>Add 5</button>
        <button onClick={reset}>Reset</button>
      </div>
      <div>
        <input value={value} onChange={handleChange} />
        <p>Value: {value}</p>
      </div>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
