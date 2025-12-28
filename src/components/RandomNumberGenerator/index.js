// Write your code here
import {Component} from 'react'

class RandomNumberGenerator extends Component {
  state = {randomNumber: 0,}

  onChangeRandomNumber = () => {
    const randomNumber = Math.ceil(Math.random() * 100)
    this.setState({randomNumber: randomNumber})
  }
  render() {
    const {randomNumber} = this.state
    return (
      <div className="random-container">
        <div className="class-container">
          <h1 className="head">Random Number</h1>
          <p className="description">
            Generate a random number in the range of 0 to 100
          </p>
          <div>
            <button onClick={this.onChangeRandomNumber} type="button">
              Generate
            </button>
           
          </div> <p>{randomNumber}</p>
        </div>
      </div>
    )
  }
}
export default RandomNumberGenerator
