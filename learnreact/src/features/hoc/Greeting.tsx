interface GreetingProps {
    name: string;
}

// Simple component without border
function Greeting({ name }: GreetingProps) {
    return <h1>Hello, {name}!</h1>;
}

export default Greeting;