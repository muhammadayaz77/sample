import { BrowserRouter as Router, Routes, Route } from "react-router";
import SignIn from "./AuthPages/SignIn";
import SignUp from "./AuthPages/SignUp";
import NotFound from "./OtherPage/NotFound";
import UserProfiles from "./UserProfiles";
import Videos from "./UiElements/Videos";
import Images from "./UiElements/Images";
import Alerts from "./UiElements/Alerts";
import Badges from "./UiElements/Badges";
import Avatars from "./UiElements/Avatars";
import Buttons from "./UiElements/Buttons";
import LineChart from "./Charts/LineChart";
import BarChart from "./Charts/BarChart";
import Calendar from "./Calendar";
import BasicTables from "./Tables/BasicTables";
import FormElements from "./Forms/FormElements";
import Blank from "./Blank";
import AppLayout from "../layout/AppLayout";
import { ScrollToTop } from "../components/common/ScrollToTop";
import Home from "./Dashboard/Home";
const ComponentName: React.FC = () => {
  return (
    <>
    <Router>
        <ScrollToTop />
        <Routes>
          {/* Dashboard Layout */}
          <Route element={<AppLayout />}>
            <Route index path="/" element={<Home />} />

            {/* Others Page */}
            <Route path="/profile" element={<UserProfiles />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/blank" element={<Blank />} />

            {/* Forms */}
            <Route path="/form-elements" element={<FormElements />} />

            {/* Tables */}
            <Route path="/basic-tables" element={<BasicTables />} />

            {/* Ui Elements */}
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/avatars" element={<Avatars />} />
            <Route path="/badge" element={<Badges />} />
            <Route path="/buttons" element={<Buttons />} />
            <Route path="/images" element={<Images />} />
            <Route path="/videos" element={<Videos />} />

            {/* Charts */}
            <Route path="/line-chart" element={<LineChart />} />
            <Route path="/bar-chart" element={<BarChart />} />
          </Route>

          {/* Auth Layout */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          {/* Fallback Route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  );
};

export default ComponentName;