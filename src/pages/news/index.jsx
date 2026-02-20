import { Routes, Route } from 'react-router-dom';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import NewsList from './NewsList';
import NewDetail from './NewDetail';

const News = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<NewsList />} />
        <Route path=":id" element={<NewDetail />} />
      </Routes>
      <Footer />
    </>
  );
};

export default News;
