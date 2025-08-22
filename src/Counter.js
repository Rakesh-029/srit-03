import { Component } from "react";

class Counter extends Component {
    constructor(props) {
        super(props);
        this.state = {
            count: 0,
            error: false
        };
    }

    clicked = () => {
        this.setState(prev => ({ error: !prev.error }));
    }

    increase = () => {
        this.setState({ count: this.state.count + 1 });
    }

    decrease = () => {
        this.setState({ count: this.state.count - 1 });
    }

    reset = () => {
        this.setState({ count: 0 });
    }

    render() {
        console.log("render");
        const { count, error } = this.state;
        return (
            <>
              <h2>Count: {count}</h2>
              <button onClick={this.increase}>increase</button>
              <button onClick={this.decrease}>decrease</button>
              <button onClick={this.reset}>reset</button>

              {error ? <p>Error occurred</p> : <p>No error</p>}
              <button onClick={this.clicked}>click me</button>
            </>
        );
    }
}

export default Counter;
