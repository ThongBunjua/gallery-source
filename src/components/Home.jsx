import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container text-center mt-5">
      <h1>📸 ยินดีต้อนรับสู่แกลเลอรี่ของฉัน</h1>
      <p>รวมภาพสวยๆ จากทั่วโลก (จำลอง)</p>
      <Link to="/gallery" className="btn btn-primary btn-lg">ไปดูรูปภาพเลย</Link>
    </div>
  );
}
export default Home;