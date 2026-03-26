import React, { Component } from "react";

class Welcome extends Component {
  constructor(props) {
    super(props);
    this.state = { visible: true };
    this.toggle = this.toggle.bind(this);
  }

  toggle() {
    this.setState((prev) => ({ visible: !prev.visible }));
  }

  render() {
    const { name } = this.props;
    const { visible } = this.state;

    return (
      <div>
        <h1 className="hero-title">
          {visible
            ? `Hello, I’m ${name}`
            : `Welcome! I'm ${name}, Let’s build something amazing`}
        </h1>
        <p className="sub-title">I develop websites and web applications.</p>

        <div className="mt-3">
          <button className="btn btn-secondary btn-anim" onClick={this.toggle}>
            {visible ? "Click me" : "Show message"}
          </button>
        </div>
      </div>
    );
  }
}

export default Welcome;
