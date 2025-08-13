import { Component } from 'react';

class YourCounter extends Component {
    constructor(props) {
        super(props);

        this.state = {
            count: 0,
            mode: "increment"
        }
    }

    changesCount = () => {
        this.setState({
            count: this.state.mode === 'increment' ? this.state.count + 1 : this.state.count - 1
        })
    }

    changeCount = () => {
        this.setState({
            mode: this.state.mode === 'increment' ? 'decrement' : 'increment'
        })
    }

    addCount = () => {
        this.setState({
            count: this.state.count + 1
        })
    }

    subtractCount = () => {
        this.setState({
            count: this.state.count - 1
        })
    }

    addFiveCount = () => {
        this.setState({
            count: this.state.count + 5
        })
    }

    subtractFiveCount = () => {
        this.setState({
            count: this.state.count - 5
        })
    }

    resetCount = () => {
        this.setState({
            count: 0
        })
    }

    instAddCount = () => {
        this.setState({
            count: this.state.count = 10
        })
    }

    instSubtractCount = () => {
        this.setState({
            count: this.state.count = -10
        })
    }

    render() {
        return (
            <div>
                <p>Count: {this.state.count}</p>
                <span>Состояние: {this.state.mode === 'increment' ? "Добавить" : "Отнять"}</span>
                <button onClick={this.changesCount}>{this.state.mode === 'increment' ? "Добавить" : "Отнять"}</button>
                <button onClick={this.changeCount}>Переключить на {this.state.mode === 'increment' ? "Отнять" : "Добавить"}</button>
                <button onClick={this.addCount}>Добавить 1</button>
                <button onClick={this.subtractCount}>Отнять 1</button>
                <button onClick={this.addFiveCount}>Добавить 5</button>
                <button onClick={this.subtractFiveCount}>Отнять 5</button>
                <button onClick={this.resetCount}>Сброс</button>
                <button onClick={this.instAddCount}>Установить 10</button>
                <button onClick={this.instSubtractCount}>Установить -10</button>

            </div>
        )
    }

}

export default YourCounter