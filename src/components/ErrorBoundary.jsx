import { Component } from 'react';

export default class ErrorBoundary extends Component {
  state = { failed: false, run: 0 };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error('BelajarPas render error', error, info);
  }

  reset = () => this.setState(({ run }) => ({ failed: false, run: run + 1 }));

  render() {
    if (!this.state.failed) return <div key={this.state.run} className="contents">{this.props.children}</div>;
    return (
      <div className="mx-auto grid min-h-dvh max-w-[640px] place-content-center gap-5 px-5 text-center">
        <h1 className="t-h2">Ada yang tidak beres di halaman ini.</h1>
        <div>
          <button type="button" onClick={this.reset} className="btn btn-primary">
            Mulai Ulang
          </button>
        </div>
      </div>
    );
  }
}
