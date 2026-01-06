function Gallery() {
  // สร้างข้อมูลรูปภาพจำลอง 3 รูป
  const photos = [
    { id: 1, title: "ภูเขา", url: "https://via.placeholder.com/300/92c952" },
    { id: 2, title: "ทะเล", url: "https://via.placeholder.com/300/771796" },
    { id: 3, title: "เมือง", url: "https://via.placeholder.com/300/24f355" }
  ];

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">อัลบั้มรูปภาพ</h2>
      <div className="row">
        {photos.map(photo => (
          <div key={photo.id} className="col-md-4 mb-3">
            <div className="card">
              <img src={photo.url} className="card-img-top" alt={photo.title} />
              <div className="card-body">
                <h5 className="card-title">{photo.title}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Gallery;