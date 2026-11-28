
import ArrowDown from '../common/ArrowDown';

import Sidebar from '../layout/Sidebar';
import BigIntro from '../layout/BigIntro';
import History from '../layout/History';
import Projects from '../layout/Projects';
import Contact from '../layout/Contact';

function Home({ text }) {
    return (
        <div className="home">
            <BigIntro />
            <History />
            <Projects />
            <Contact />

            {/*<ArrowDown />*/}
        </div>
    )
}
export default Home;