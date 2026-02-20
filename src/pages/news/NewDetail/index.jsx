import { useParams } from 'react-router-dom';
import './index.css';
import Footer from '../../../components/Footer';
import newsData from '../data';

const NewDetail = () => {
    const { id } = useParams();
    const news = newsData.find((n) => n.id === id);

    if (!news) return <div className="container">Yangilik topilmadi.</div>;

    return (
        <div className="container my-5">

            <div className="">
                <img className="img-card rounded" src={news.Img} alt="News" />
            </div>

            <div className="news-block">
                <div className="row align-items-center">
                    <div className="mb-4 mb-md-0">
                        <h3 className='fs-1 fw-bold'>{news.title}</h3>
                        <p className='fs-4 fw-bold'>{news.fullText}</p>
                        <span className="date">{news.date}</span>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default NewDetail;
