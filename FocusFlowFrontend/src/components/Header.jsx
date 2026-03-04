import { Gamepad2 } from "lucide-react";

function Header() {
    return (
        <div className="page-container">
            <div className="header-panel arcade-panel arcade-float">
                <div className="header-row">
                    <Gamepad2 className="header-icon" />
                    <h1 className="arcade-title">FOCUS FLOW</h1>
                    <Gamepad2 className="header-icon" />
                </div>
            </div>

            <div className="scanline-wrapper arcade-scanline"></div>

            <p className="arcade-subtitle subtitle">
                🎮 Insert Thoughts • Generate Tasks 🎮
            </p>
        </div>
    );
}

export default Header;