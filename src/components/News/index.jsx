import './index.css';
import { Link } from 'react-router-dom';

const News = ({ id, title, text, date, Img }) => {
    return (
        <Link to={`/news/${id}`} className="news-block text-decoration-none">
            <div className="row d-flex align-items-center">
                <div className="col-md-6 col-12 mb-4 mb-md-0">
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <span className="date">{date}</span>
                    <div className="mt-3">
                    </div>
                </div>
                <div className="col-md-6 col-12 text-center">
                    <img className="news-img img-fluid rounded" src={Img} alt="News" />
                </div>
            </div>
        </Link>
    );
};

export default News;
