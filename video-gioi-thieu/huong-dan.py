import json
# mỗi dòng: [từ bước, đến bước, lời đọc, thông báo minh hoạ (nếu có)]
def v(title, lines): return {'title': title, 'lines': [['phuoc', l[2]] for l in lines], 'steps': [[l[0], l[1]] for l in lines], 'notes': [l[3] if len(l) > 3 else None for l in lines]}
d = {
 'nhap-kho': v('Hướng dẫn nhập kho', [
  [0,0,'Muốn nhập hàng, bạn vào Kho, chọn Nhập xuất kho, rồi bấm Nhập hàng.'],
  [1,5,'Bước một, chọn kho nhận và nhà cung cấp, rồi bấm Tiếp tục.'],
  [6,8,'Bước hai, đánh dấu những vật tư cần nhập.'],
  [9,10,'Bước ba, nhập số lượng, kiểm tra đơn giá, rồi gửi duyệt.'],
  [11,14,'Thủ kho duyệt trước, sau đó kế toán xác nhận.', 'Có phiếu nhập kho đang chờ bạn duyệt'],
  [15,15,'Duyệt xong, tồn kho tự tăng theo phiếu.', 'Đã nhập kho: Bay xây thép +50, Bulong nở +200']]),
 'xuat-kho': v('Hướng dẫn xuất kho', [
  [0,1,'Xuất kho cũng làm ở màn này. Bấm tạo phiếu, rồi chọn Xuất khác.'],
  [2,4,'Chọn kho xuất, ghi rõ lý do, rồi bấm Tiếp tục.'],
  [5,7,'Chọn vật tư. Hệ thống hiện luôn số đang tồn.'],
  [8,9,'Nhập số lượng cần xuất, rồi gửi duyệt.'],
  [10,11,'Người duyệt kiểm tra, rồi bấm Duyệt.', 'Có phiếu xuất kho đang chờ bạn duyệt'],
  [12,12,'Duyệt xong, tồn kho tự giảm.', 'Đã xuất kho: Bay xây thép −10, Bulong nở −40']]),
 'cham-cong': v('Hướng dẫn chấm công', [
  [0,0,'Đến chỗ làm, bạn mở Chấm công và bấm Vào ca.'],
  [1,2,'Ghi nội dung công việc. Hệ thống lấy vị trí và ảnh xác nhận.'],
  [3,4,'Giờ vào đã được ghi. Hết giờ thì bấm Ra ca.', 'Chấm công vào ca thành công'],
  [5,6,'Chụp xác nhận lần nữa là xong ca.', 'Đã ghi giờ ra ca'],
  [7,7,'Quản lý xem được công cả tháng của từng người.', 'Có ca chấm công đang chờ bạn duyệt']]),
}
json.dump(d, open('kich-ban.hd.json', 'w'), ensure_ascii=False, indent=1)
