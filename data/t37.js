window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t37"] = {
 "essays": [
  {
   "q": "Tại sao nói không thể thực sự 'xóa' một phần tử khỏi mảng trong Java? Cơ chế xóa hoạt động thế nào và độ phức tạp?",
   "a": "Mảng có kích thước cố định nên không thể co lại. Để 'xóa' phải dịch các phần tử phía sau vị trí xóa sang trái một vị trí (hoặc tạo mảng mới nhỏ hơn 1 rồi copy) và giảm biến đếm kích thước logic. Vì phải dịch chuyển nên độ phức tạp là O(n). ArrayList.remove() làm điều tương tự một cách tự động.",
   "kw": [
    [
     "kích thước cố định",
     "fixed",
     "cố định"
    ],
    [
     "dịch",
     "shift",
     "di chuyển"
    ],
    [
     "o(n)"
    ],
    [
     "mảng mới",
     "new array",
     "size logic",
     "kích thước logic",
     "biến đếm"
    ]
   ]
  },
  {
   "q": "Làm thế nào xóa nhiều phần tử khỏi mảng rất lớn (1 triệu bản ghi) hiệu quả? Vì sao không xóa từng phần tử một?",
   "a": "Xóa từng phần tử tốn O(n) mỗi lần dịch chuyển nên tổng O(n*m). Cách tốt hơn là Mark and Sweep: duyệt một lần, đánh dấu phần tử cần xóa (flag hoặc Set), rồi copy các phần tử không bị đánh dấu sang mảng mới - tổng O(n). Ngoài ra có thể dùng cấu trúc dữ liệu phù hợp hơn (LinkedList, HashSet) hoặc lazy deletion rồi compact định kỳ.",
   "kw": [
    [
     "mark",
     "đánh dấu",
     "flag"
    ],
    [
     "mảng mới",
     "new array",
     "copy"
    ],
    [
     "o(n)"
    ],
    [
     "lazy",
     "xóa lười"
    ],
    [
     "linkedlist",
     "hashset",
     "cấu trúc dữ liệu"
    ]
   ]
  },
  {
   "q": "Lazy Deletion là gì? Khi nào dùng?",
   "a": "Thay vì xóa ngay, ta chỉ đánh dấu phần tử là 'đã xóa' và bỏ qua nó trong các thao tác sau. Định kỳ thực hiện compact để loại bỏ hẳn các phần tử đã đánh dấu. Phù hợp khi xóa xảy ra thường xuyên và chi phí dịch chuyển mảng mỗi lần là quá đắt.",
   "kw": [
    [
     "đánh dấu",
     "mark",
     "flag"
    ],
    [
     "bỏ qua",
     "skip",
     "ignore"
    ],
    [
     "compact",
     "dọn",
     "định kỳ"
    ]
   ]
  },
  {
   "q": "So sánh độ phức tạp trung bình / tệ nhất / tốt nhất của Bubble, Selection, Insertion Sort. Thuật toán nào stable?",
   "a": "Bubble Sort: trung bình và tệ nhất O(n²), tốt nhất O(n) (khi đã sắp xếp và có cờ dừng sớm), stable. Selection Sort: luôn O(n²) ở mọi trường hợp, không stable. Insertion Sort: trung bình/tệ nhất O(n²), tốt nhất O(n), stable và hiệu quả với mảng nhỏ hoặc gần như đã sắp xếp.",
   "kw": [
    [
     "bubble"
    ],
    [
     "selection"
    ],
    [
     "insertion"
    ],
    [
     "o(n²)",
     "o(n^2)",
     "n bình phương",
     "n2"
    ],
    [
     "stable",
     "ổn định"
    ]
   ]
  },
  {
   "q": "So sánh Merge Sort, Quick Sort và Heap Sort về độ phức tạp, bộ nhớ phụ và tính stable.",
   "a": "Merge Sort: O(n log n) mọi trường hợp, stable, cần O(n) bộ nhớ phụ. Quick Sort: trung bình O(n log n) nhưng tệ nhất O(n²) (chọn pivot xấu), không stable, rất nhanh trên thực tế. Heap Sort: O(n log n) mọi trường hợp, không stable, in-place (không cần bộ nhớ phụ đáng kể).",
   "kw": [
    [
     "merge"
    ],
    [
     "quick"
    ],
    [
     "heap"
    ],
    [
     "o(n log n)",
     "n log n",
     "nlogn"
    ],
    [
     "stable",
     "ổn định"
    ],
    [
     "bộ nhớ phụ",
     "o(n)",
     "in-place",
     "không gian"
    ]
   ]
  },
  {
   "q": "Java dùng thuật toán sắp xếp nào cho Arrays.sort() với mảng nguyên thủy và với mảng đối tượng? Tại sao khác nhau?",
   "a": "Mảng kiểu nguyên thủy dùng Dual-Pivot Quick Sort (nhanh, ít bộ nhớ, không cần stable vì giá trị bằng nhau không phân biệt được). Mảng đối tượng dùng Tim Sort - kết hợp Merge Sort và Insertion Sort, stable nên giữ nguyên thứ tự tương đối của các phần tử bằng nhau (quan trọng khi sort theo nhiều tiêu chí).",
   "kw": [
    [
     "dual-pivot",
     "dual pivot"
    ],
    [
     "tim sort",
     "timsort"
    ],
    [
     "nguyên thủy",
     "primitive"
    ],
    [
     "stable",
     "ổn định"
    ],
    [
     "merge",
     "insertion"
    ]
   ]
  },
  {
   "q": "Stable sorting là gì? Cho ví dụ vì sao stable quan trọng.",
   "a": "Stable sorting giữ nguyên thứ tự tương đối của các phần tử có khóa bằng nhau. Ví dụ sắp xếp danh sách nhân viên theo phòng ban rồi theo lương: nếu sort lương là stable thì những người cùng lương vẫn giữ thứ tự theo phòng ban trước đó.",
   "kw": [
    [
     "thứ tự tương đối",
     "relative order",
     "giữ nguyên thứ tự"
    ],
    [
     "bằng nhau",
     "equal",
     "trùng khóa"
    ],
    [
     "stable",
     "ổn định"
    ]
   ]
  },
  {
   "q": "Trình bày ý tưởng và độ phức tạp của Binary Search. Điều kiện áp dụng? Vì sao tính mid = left + (right - left) / 2?",
   "a": "Binary Search yêu cầu mảng đã sắp xếp; mỗi bước so sánh phần tử giữa với target rồi loại bỏ một nửa không gian tìm kiếm, nên độ phức tạp O(log n), bộ nhớ O(1) với bản lặp. Công thức left + (right - left)/2 tránh tràn số int có thể xảy ra với (left + right)/2 khi left và right lớn.",
   "kw": [
    [
     "đã sắp xếp",
     "sorted"
    ],
    [
     "chia đôi",
     "một nửa",
     "half"
    ],
    [
     "o(log n)",
     "log n",
     "logn"
    ],
    [
     "tràn",
     "overflow"
    ]
   ]
  },
  {
   "q": "So sánh Linear Search, Jump Search, Interpolation Search, Exponential Search: điều kiện và độ phức tạp.",
   "a": "Linear: không yêu cầu sắp xếp, O(n). Jump Search: mảng sắp xếp, nhảy theo khối kích thước √n rồi linear trong khối, O(√n). Interpolation: mảng sắp xếp và phân bố đều, ước lượng vị trí theo giá trị, trung bình O(log log n) nhưng tệ nhất O(n). Exponential: mảng sắp xếp, tìm range bằng cách nhân đôi rồi binary search, O(log n), hiệu quả khi phần tử ở gần đầu.",
   "kw": [
    [
     "linear",
     "tuần tự"
    ],
    [
     "jump"
    ],
    [
     "interpolation"
    ],
    [
     "exponential"
    ],
    [
     "o(√n)",
     "√n",
     "sqrt"
    ],
    [
     "log log n",
     "o(log n)"
    ]
   ]
  },
  {
   "q": "Kiểm tra palindrome cho chuỗi bằng Two Pointers: ý tưởng và độ phức tạp? Làm sao xử lý ký tự đặc biệt/chữ hoa?",
   "a": "Làm sạch chuỗi (loại ký tự không phải chữ/số bằng regex, đưa về lowercase), sau đó dùng hai con trỏ left và right từ hai đầu tiến vào giữa, nếu có cặp ký tự khác nhau thì trả về false. Time O(n), space O(n) cho chuỗi đã làm sạch (có thể O(1) nếu bỏ qua ký tự không hợp lệ ngay khi duyệt).",
   "kw": [
    [
     "two pointers",
     "hai con trỏ",
     "left",
     "right"
    ],
    [
     "lowercase",
     "chữ thường",
     "làm sạch",
     "replaceall"
    ],
    [
     "o(n)"
    ]
   ]
  },
  {
   "q": "Kiểm tra số nguyên có là palindrome mà không chuyển sang chuỗi: ý tưởng? Vì sao chỉ đảo một nửa số?",
   "a": "Loại trước các trường hợp x < 0 hoặc x tận cùng bằng 0 (trừ 0). Sau đó đảo ngược dần các chữ số cuối sang biến reversed cho đến khi reversed >= x, tức đã đảo một nửa; so sánh x == reversed (số chữ số chẵn) hoặc x == reversed/10 (lẻ). Chỉ đảo một nửa để tránh tràn số int và tiết kiệm phép tính. Time O(log x), space O(1).",
   "kw": [
    [
     "một nửa",
     "half",
     "nửa"
    ],
    [
     "reversed",
     "đảo"
    ],
    [
     "số âm",
     "negative",
     "< 0",
     "âm"
    ],
    [
     "tràn",
     "overflow",
     "o(1)"
    ]
   ]
  },
  {
   "q": "Các cách tính Fibonacci (đệ quy, memoization, lặp) khác nhau thế nào về độ phức tạp?",
   "a": "Đệ quy thuần: O(2^n) time vì tính lặp lại các bài toán con, O(n) stack. Memoization: lưu kết quả đã tính trong Map/mảng, O(n) time và O(n) space. Lặp với hai biến prev, curr: O(n) time, O(1) space - tốt nhất. Ngoài ra lưu ý int sẽ tràn với n >= 47.",
   "kw": [
    [
     "đệ quy",
     "recursive"
    ],
    [
     "o(2^n)",
     "2^n",
     "mũ"
    ],
    [
     "memoization",
     "memo",
     "cache"
    ],
    [
     "lặp",
     "iterative"
    ],
    [
     "o(1)",
     "o(n)"
    ]
   ]
  },
  {
   "q": "Giải thích bài toán FizzBuzz và vì sao thứ tự kiểm tra quan trọng. Có cách nào không cần kiểm tra %15?",
   "a": "In 1..n: chia hết cho 3 in Fizz, cho 5 in Buzz, cho cả hai in FizzBuzz, còn lại in số. Phải kiểm tra điều kiện chia hết cho 15 (cả 3 và 5) trước, nếu không nhánh %3 sẽ bắt trước và chỉ in Fizz. Cách khác là nối chuỗi: output rỗng; nếu %3 thêm Fizz; nếu %5 thêm Buzz; nếu output rỗng thì dùng số. Time O(n).",
   "kw": [
    [
     "15",
     "cả 3 và 5",
     "cả hai"
    ],
    [
     "thứ tự",
     "trước",
     "order"
    ],
    [
     "nối chuỗi",
     "concat",
     "output +=",
     "stringbuilder"
    ],
    [
     "o(n)"
    ]
   ]
  },
  {
   "q": "Tối ưu kiểm tra số nguyên tố: vì sao chỉ cần duyệt đến √n? Sieve of Eratosthenes hoạt động thế nào?",
   "a": "Nếu n = a × b với a > √n thì b < √n, nên nếu có ước thì đã có ước <= √n; ta chỉ duyệt i*i <= n (bỏ số chẵn) - O(√n). Sieve of Eratosthenes tìm mọi số nguyên tố đến n: đánh dấu tất cả là nguyên tố, với mỗi số nguyên tố i đánh dấu các bội số bắt đầu từ i*i là hợp số. Time O(n log log n), space O(n).",
   "kw": [
    [
     "√n",
     "sqrt",
     "căn"
    ],
    [
     "sieve",
     "eratosthenes",
     "sàng"
    ],
    [
     "bội số",
     "multiple"
    ],
    [
     "o(n log log n)",
     "log log n"
    ],
    [
     "o(n)",
     "boolean"
    ]
   ]
  },
  {
   "q": "Tính factorial: đệ quy vs lặp vs BigInteger. Khi nào cần BigInteger? Độ phức tạp?",
   "a": "Đệ quy và lặp đều O(n) time; lặp có space O(1), đệ quy O(n) do call stack (có nguy cơ StackOverflow với n lớn). Giá trị factorial tăng cực nhanh: int tràn từ 13!, long tràn từ 21!, nên với số lớn phải dùng BigInteger (multiply) để có độ chính xác tuyệt đối.",
   "kw": [
    [
     "đệ quy",
     "recursive"
    ],
    [
     "lặp",
     "iterative"
    ],
    [
     "biginteger"
    ],
    [
     "tràn",
     "overflow"
    ],
    [
     "call stack",
     "stack",
     "o(n)"
    ]
   ]
  },
  {
   "q": "Đảo ngược số nguyên 32-bit: thuật toán và cách phát hiện overflow?",
   "a": "Lặp: lấy chữ số cuối bằng x % 10, ghép vào reversed = reversed * 10 + digit, rồi x /= 10. Trước khi nhân phải kiểm tra overflow: nếu reversed > Integer.MAX_VALUE/10 (hoặc bằng và digit > 7), hoặc tương tự phía âm với MIN_VALUE (digit < -8) thì trả về 0. Time O(log x) (số chữ số), space O(1).",
   "kw": [
    [
     "% 10",
     "chữ số cuối",
     "digit"
    ],
    [
     "x /= 10",
     "/ 10",
     "chia 10"
    ],
    [
     "overflow",
     "tràn"
    ],
    [
     "max_value",
     "min_value",
     "integer.max"
    ],
    [
     "o(log"
    ]
   ]
  },
  {
   "q": "Số hoàn hảo là gì? Tối ưu brute force kiểm tra thế nào?",
   "a": "Số hoàn hảo bằng tổng các ước thật sự của nó (không kể chính nó), ví dụ 6 = 1+2+3, 28 = 1+2+4+7+14. Thay vì duyệt đến n/2, chỉ duyệt i đến √n: mỗi ước i có ước đối ứng n/i; cần tránh cộng hai lần khi i == n/i (số chính phương). Time O(√n), space O(1). Công thức Euclid: số hoàn hảo chẵn có dạng 2^(p-1) * (2^p - 1) với 2^p - 1 là số nguyên tố Mersenne.",
   "kw": [
    [
     "tổng các ước",
     "tổng ước",
     "divisor"
    ],
    [
     "√n",
     "sqrt",
     "căn"
    ],
    [
     "n / i",
     "ước đối",
     "cặp ước"
    ],
    [
     "euclid",
     "mersenne"
    ]
   ]
  },
  {
   "q": "Thuật toán Euclid tìm ƯCLN hoạt động thế nào? Tính BCNN từ ƯCLN ra sao và có lưu ý gì?",
   "a": "Euclid dựa trên GCD(a, b) = GCD(b, a mod b), lặp đến khi b = 0 thì GCD = a (ví dụ GCD(12,8) = GCD(8,4) = GCD(4,0) = 4). Độ phức tạp O(log(min(a,b))). BCNN: lcm = a*b / gcd; lưu ý a*b có thể tràn int nên nên chia trước (a / gcd * b) hoặc dùng long. Java không có Math.gcd; dùng BigInteger.gcd hoặc tự cài.",
   "kw": [
    [
     "a mod b",
     "a % b",
     "phần dư"
    ],
    [
     "b = 0",
     "b == 0",
     "b != 0"
    ],
    [
     "o(log"
    ],
    [
     "a * b",
     "a*b",
     "gcd"
    ],
    [
     "tràn",
     "overflow",
     "long"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Mảng Java không thể 'xóa' phần tử vì lý do nào?",
   "o": [
    "Mảng là immutable hoàn toàn",
    "Mảng có kích thước cố định sau khi tạo",
    "JVM cấm thao tác ghi vào mảng",
    "Mảng chỉ lưu kiểu nguyên thủy"
   ],
   "a": 1,
   "e": "Kích thước mảng cố định; 'xóa' thực chất là dịch phần tử và giảm kích thước logic hoặc tạo mảng mới."
  },
  {
   "q": "Độ phức tạp thời gian của việc xóa một phần tử ở vị trí index trong mảng bằng cách dịch trái là?",
   "o": [
    "O(1) vì chỉ cần gán null",
    "O(log n) nhờ binary search",
    "O(n²) vì phải duyệt hai vòng",
    "O(n) trong trường hợp xấu nhất"
   ],
   "a": 3,
   "e": "Phải dịch tất cả phần tử phía sau lên một vị trí nên O(n)."
  },
  {
   "q": "Cho code:\nint[] arr = {10, 20, 30, 40};\nint[] r = removeElement(arr, 1);\nSystem.out.println(Arrays.toString(r));\n(removeElement như trong tài liệu). Kết quả?",
   "o": [
    "[10, 30, 40]",
    "[10, 20, 40]",
    "[20, 30, 40]",
    "[10, 30, 40, 0]"
   ],
   "a": 0,
   "e": "Phần tử tại index 1 (20) bị loại, các phần tử sau dịch lên; mảng mới có độ dài 3."
  },
  {
   "q": "Gọi removeElement(new int[]{1,2,3}, 3) với code trong tài liệu sẽ cho kết quả gì?",
   "o": [
    "Trả về mảng {1,2}",
    "Trả về mảng {1,2,3} không đổi",
    "Ném IndexOutOfBoundsException vì index >= arr.length",
    "Trả về mảng rỗng"
   ],
   "a": 2,
   "e": "Điều kiện index >= arr.length được kiểm tra đầu hàm và ném ngoại lệ."
  },
  {
   "q": "Phương pháp Mark and Sweep khi xóa nhiều phần tử khỏi mảng 1 triệu phần tử có độ phức tạp?",
   "o": [
    "O(n²) vì mỗi phần tử phải dịch chuyển",
    "O(n log n) vì phải sắp xếp trước",
    "O(n) vì chỉ duyệt mảng một lần",
    "O(1) vì chỉ đánh dấu"
   ],
   "a": 2,
   "e": "Duyệt một lần, copy phần tử không bị đánh dấu sang mảng mới; contains của HashSet là O(1) trung bình."
  },
  {
   "q": "Trong removeMultiple(int[] arr, Set<Integer> indicesToRemove), nếu Set chứa index nằm ngoài mảng thì điều gì xảy ra?",
   "o": [
    "newSize bị tính sai (nhỏ hơn thực tế) nên mảng mới thiếu chỗ và có thể ném ArrayIndexOutOfBoundsException",
    "Chúng bị bỏ qua tự động, kết quả vẫn đúng",
    "Ném NullPointerException ngay khi gọi",
    "Mảng mới có kích thước lớn hơn và chứa số 0"
   ],
   "a": 0,
   "e": "newSize = arr.length - set.size() giả định mọi index trong set đều hợp lệ; index thừa làm mảng mới quá nhỏ nên ghi vượt biên."
  },
  {
   "q": "Cấu trúc nào xóa phần tử O(1) khi đã có sẵn con trỏ tới node đó?",
   "o": [
    "ArrayList",
    "Mảng int[]",
    "TreeSet",
    "LinkedList (danh sách liên kết đôi)"
   ],
   "a": 3,
   "e": "Chỉ cần sửa con trỏ prev/next; ArrayList/mảng phải dịch phần tử, TreeSet là O(log n)."
  },
  {
   "q": "Lazy Deletion có đặc điểm nào sau đây?",
   "o": [
    "Xóa vật lý ngay và giải phóng bộ nhớ tức thì",
    "Chỉ đánh dấu 'đã xóa', bỏ qua khi xử lý và compact định kỳ",
    "Luôn dùng LinkedList để lưu dữ liệu",
    "Sắp xếp lại mảng sau mỗi thao tác xóa"
   ],
   "a": 1,
   "e": "Lazy deletion trì hoãn chi phí dịch chuyển, gom lại thành một lần compact."
  },
  {
   "q": "Thuật toán sắp xếp nào sau đây KHÔNG stable?",
   "o": [
    "Bubble Sort",
    "Selection Sort",
    "Insertion Sort",
    "Merge Sort"
   ],
   "a": 1,
   "e": "Selection Sort hoán đổi phần tử xa nhau nên phá thứ tự tương đối; Bubble, Insertion, Merge đều stable."
  },
  {
   "q": "Độ phức tạp thời gian tốt nhất của Insertion Sort khi mảng đã sắp xếp là?",
   "o": [
    "O(1)",
    "O(log n)",
    "O(n²)",
    "O(n)"
   ],
   "a": 3,
   "e": "Mỗi phần tử chỉ so sánh một lần với phần tử trước nên chỉ còn một lượt duyệt."
  },
  {
   "q": "Merge Sort có nhược điểm chính nào?",
   "o": [
    "Cần O(n) bộ nhớ phụ",
    "Tệ nhất là O(n²)",
    "Không stable",
    "Không thể sắp xếp mảng lớn"
   ],
   "a": 0,
   "e": "Merge Sort luôn O(n log n) và stable, nhưng cần mảng phụ để trộn."
  },
  {
   "q": "Trường hợp nào Quick Sort suy biến về O(n²)?",
   "o": [
    "Mảng chứa quá nhiều phần tử trùng lặp bất kỳ",
    "Mảng có số phần tử là lũy thừa của 2",
    "Chọn pivot liên tục là phần tử nhỏ nhất/lớn nhất (vd mảng đã sắp xếp với pivot đầu mảng)",
    "Khi sử dụng đệ quy"
   ],
   "a": 2,
   "e": "Phân hoạch cực kỳ mất cân bằng (n-1 và 0) làm độ sâu đệ quy là n."
  },
  {
   "q": "Heap Sort có tính chất nào sau đây?",
   "o": [
    "O(n log n) mọi trường hợp, cần O(n) bộ nhớ phụ, stable",
    "O(n) trong trường hợp tốt nhất, stable",
    "O(n log n) mọi trường hợp, in-place, không stable",
    "O(n²) trong trường hợp xấu nhất, in-place"
   ],
   "a": 2,
   "e": "Heap Sort không cần bộ nhớ phụ đáng kể nhưng không giữ thứ tự phần tử bằng nhau."
  },
  {
   "q": "Java dùng thuật toán nào trong Arrays.sort(Object[])?",
   "o": [
    "Tim Sort (kết hợp Merge Sort và Insertion Sort)",
    "Dual-Pivot Quick Sort",
    "Heap Sort",
    "Bubble Sort"
   ],
   "a": 0,
   "e": "Đối tượng cần sắp xếp stable nên dùng Tim Sort; Dual-Pivot Quick Sort dành cho mảng nguyên thủy."
  },
  {
   "q": "Java dùng thuật toán nào cho Arrays.sort(int[])?",
   "o": [
    "Tim Sort",
    "Merge Sort thuần",
    "Counting Sort",
    "Dual-Pivot Quick Sort"
   ],
   "a": 3,
   "e": "Với kiểu nguyên thủy không cần stable nên dùng Dual-Pivot Quick Sort."
  },
  {
   "q": "Điều kiện bắt buộc của Binary Search là gì?",
   "o": [
    "Mảng không chứa phần tử trùng",
    "Mảng đã được sắp xếp",
    "Mảng có độ dài là lũy thừa của 2",
    "Mảng chỉ chứa số nguyên dương"
   ],
   "a": 1,
   "e": "Việc loại bỏ một nửa dựa trên việc so sánh với phần tử giữa chỉ đúng khi dữ liệu có thứ tự."
  },
  {
   "q": "Đọc code:\nint[] a = {1, 3, 5, 7, 9, 11};\nSystem.out.println(binarySearch(a, 7));\nSystem.out.println(binarySearch(a, 4));\n(binarySearch như trong tài liệu). Output?",
   "o": [
    "2 rồi -1",
    "3 rồi -1",
    "3 rồi 1",
    "4 rồi 0"
   ],
   "a": 1,
   "e": "7 nằm ở index 3; 4 không có nên trả về -1."
  },
  {
   "q": "Vì sao nên viết mid = left + (right - left) / 2 thay vì (left + right) / 2?",
   "o": [
    "Chạy nhanh hơn do ít phép toán",
    "Để mid luôn là số chẵn",
    "Để tìm được phần tử đầu tiên khi có trùng lặp",
    "Tránh tràn số int khi left + right vượt Integer.MAX_VALUE"
   ],
   "a": 3,
   "e": "left + right có thể tràn int và thành số âm; cách viết kia luôn an toàn."
  },
  {
   "q": "Binary Search có độ phức tạp thời gian và bộ nhớ (bản lặp) là?",
   "o": [
    "O(log n) thời gian, O(1) bộ nhớ",
    "O(n) thời gian, O(1) bộ nhớ",
    "O(log n) thời gian, O(n) bộ nhớ",
    "O(n log n) thời gian, O(1) bộ nhớ"
   ],
   "a": 0,
   "e": "Mỗi lần chia đôi khoảng tìm kiếm; bản lặp chỉ dùng vài biến."
  },
  {
   "q": "Jump Search có độ phức tạp thời gian là?",
   "o": [
    "O(log n)",
    "O(n)",
    "O(√n)",
    "O(n log n)"
   ],
   "a": 2,
   "e": "Nhảy theo khối kích thước √n rồi linear search trong khối."
  },
  {
   "q": "Interpolation Search hiệu quả nhất khi nào?",
   "o": [
    "Mảng chưa sắp xếp",
    "Mảng có nhiều phần tử trùng",
    "Mảng đã sắp xếp và các giá trị phân bố đều",
    "Mảng rất nhỏ và phân bố lệch mạnh"
   ],
   "a": 2,
   "e": "Nó ước lượng vị trí theo giá trị; trung bình O(log log n) nhưng tệ nhất O(n) nếu phân bố lệch."
  },
  {
   "q": "Exponential Search phù hợp nhất khi nào?",
   "o": [
    "Mảng đã sắp xếp, phần tử nằm gần đầu mảng",
    "Mảng chưa sắp xếp",
    "Phần tử cần tìm luôn nằm ở cuối mảng",
    "Mảng có phân bố giá trị đều"
   ],
   "a": 0,
   "e": "Nó tìm range bằng cách nhân đôi chỉ số rồi chạy binary search trong range đó, O(log n)."
  },
  {
   "q": "Đọc code:\nisPalindrome(\"A man, a plan, a canal: Panama\")\nisPalindrome(\"race a car\")\n(code trong tài liệu - làm sạch bằng replaceAll(\"[^a-zA-Z0-9]\",\"\") + lowercase). Kết quả hai lệnh?",
   "o": [
    "false rồi true",
    "true rồi true",
    "false rồi false",
    "true rồi false"
   ],
   "a": 3,
   "e": "Chuỗi thứ nhất sau làm sạch là amanaplanacanalpanama (palindrome); chuỗi thứ hai là raceacar không phải."
  },
  {
   "q": "Trong isPalindromeNumber(int x), vì sao trả về false ngay khi x % 10 == 0 && x != 0?",
   "o": [
    "Vì chia cho 10 sẽ gây lỗi chia cho 0",
    "Số tận cùng bằng 0 (khác 0) khi đảo sẽ có chữ số đầu là 0 nên không thể bằng chính nó",
    "Vì số đó luôn là số nguyên tố",
    "Để tránh tràn số int"
   ],
   "a": 1,
   "e": "Ví dụ 10, 120 đảo thành 1, 21 nên không bao giờ palindrome."
  },
  {
   "q": "isPalindromeNumber(1221) và isPalindromeNumber(12321) lần lượt trả về? (code trong tài liệu)",
   "o": [
    "true và false",
    "true và true",
    "false và true",
    "false và false"
   ],
   "a": 1,
   "e": "1221: x=12, reversed=12 -> x==reversed. 12321: x=12, reversed=123 -> x==reversed/10."
  },
  {
   "q": "fibonacci(6) bằng đệ quy thuần (fib(n)=fib(n-1)+fib(n-2), fib(0)=0, fib(1)=1) trả về và gọi hàm tổng cộng bao nhiêu lần?",
   "o": [
    "Trả về 8, tổng cộng 6 lần gọi",
    "Trả về 13, tổng cộng 25 lần gọi",
    "Trả về 8, tổng cộng 13 lần gọi",
    "Trả về 8, tổng cộng 25 lần gọi"
   ],
   "a": 3,
   "e": "Số lời gọi c(n) = c(n-1)+c(n-2)+1 cho c(6) = 25; thể hiện bùng nổ O(2^n)."
  },
  {
   "q": "Độ phức tạp thời gian của Fibonacci đệ quy thuần là?",
   "o": [
    "O(2^n)",
    "O(n)",
    "O(n²)",
    "O(log n)"
   ],
   "a": 0,
   "e": "Mỗi lời gọi sinh hai lời gọi con và các bài toán con bị tính lặp lại."
  },
  {
   "q": "Fibonacci dùng memoization (HashMap) có độ phức tạp?",
   "o": [
    "O(2^n) time, O(n) space",
    "O(n) time, O(1) space",
    "O(n) time, O(n) space",
    "O(log n) time, O(n) space"
   ],
   "a": 2,
   "e": "Mỗi giá trị chỉ tính một lần; Map và call stack tốn O(n)."
  },
  {
   "q": "Phiên bản Fibonacci lặp với hai biến prev, curr có space complexity?",
   "o": [
    "O(n)",
    "O(log n)",
    "O(1)",
    "O(n²)"
   ],
   "a": 2,
   "e": "Chỉ dùng biến prev, curr, next nên bộ nhớ không đổi."
  },
  {
   "q": "Với kiểu int, kết quả fibonacci(n) bắt đầu tràn từ n bằng bao nhiêu?",
   "o": [
    "n = 47 (fib(47) = 2.971.215.073 > Integer.MAX_VALUE)",
    "n = 31",
    "n = 64",
    "n = 92"
   ],
   "a": 0,
   "e": "fib(46) = 1.836.311.903 còn vừa int; fib(47) vượt 2^31-1."
  },
  {
   "q": "Đọc code FizzBuzz (bản dùng i % 15 trước). Với n = 15 có bao nhiêu dòng in đúng chữ 'Fizz' (không kèm Buzz)?",
   "o": [
    "5 dòng",
    "3 dòng",
    "6 dòng",
    "4 dòng (i = 3, 6, 9, 12)"
   ],
   "a": 3,
   "e": "Các bội của 3 trong 1..15 là 3,6,9,12,15 nhưng 15 in FizzBuzz."
  },
  {
   "q": "Nếu trong FizzBuzz ta đặt điều kiện i % 3 == 0 TRƯỚC i % 15 == 0 thì i = 15 in ra gì?",
   "o": [
    "FizzBuzz",
    "Fizz",
    "Buzz",
    "15"
   ],
   "a": 1,
   "e": "Nhánh i % 3 bắt trước nên nhánh FizzBuzz không bao giờ chạy."
  },
  {
   "q": "Với FizzBuzz bản nối chuỗi (output += Fizz nếu %3, += Buzz nếu %5), i = 10 in ra?",
   "o": [
    "Fizz",
    "Buzz",
    "FizzBuzz",
    "10"
   ],
   "a": 1,
   "e": "10 chia hết cho 5 nhưng không chia hết cho 3 nên output = Buzz."
  },
  {
   "q": "Vì sao vòng lặp kiểm tra số nguyên tố chỉ cần chạy với i * i <= n?",
   "o": [
    "Vì mọi số nguyên tố đều nhỏ hơn √n",
    "Vì i * i luôn nhanh hơn phép chia",
    "Vì số chẵn không thể là số nguyên tố",
    "Nếu n có ước lớn hơn √n thì tồn tại ước đối ứng nhỏ hơn √n"
   ],
   "a": 3,
   "e": "Nếu n = a×b và a > √n thì b < √n nên chỉ cần kiểm tra ước nhỏ hơn hoặc bằng √n."
  },
  {
   "q": "isPrime(25) với code trong tài liệu (i từ 3, i*i <= n, i += 2) trả về gì và tại sao?",
   "o": [
    "false, vì khi i = 5 thì 5*5 = 25 <= 25 và 25 % 5 == 0",
    "true, vì 25 không chia hết cho 3",
    "true, vì vòng lặp dừng khi i = 5",
    "false, vì 25 là số chẵn"
   ],
   "a": 0,
   "e": "Điều kiện <= quan trọng; nếu dùng < thì 25 bị coi nhầm là số nguyên tố."
  },
  {
   "q": "Độ phức tạp thời gian của Sieve of Eratosthenes để tìm mọi số nguyên tố đến n là?",
   "o": [
    "O(√n), space O(1)",
    "O(n²), space O(n)",
    "O(n log log n), space O(n)",
    "O(n log n), space O(1)"
   ],
   "a": 2,
   "e": "Mỗi số nguyên tố p đánh dấu n/p bội số; tổng là n log log n và cần mảng boolean n+1."
  },
  {
   "q": "sieveOfEratosthenes(20) (code trong tài liệu) trả về danh sách nào?",
   "o": [
    "[1, 2, 3, 5, 7, 11, 13, 17, 19]",
    "[2, 3, 5, 7, 9, 11, 13, 17, 19]",
    "[2, 3, 5, 7, 11, 13, 17, 19]",
    "[2, 3, 5, 7, 11, 13, 17]"
   ],
   "a": 2,
   "e": "Mảng isPrime chỉ true tại các số nguyên tố trong [2, 20]; 1 không phải số nguyên tố, 9 là hợp số."
  },
  {
   "q": "Trong Sieve, vòng lặp trong bắt đầu đánh dấu từ j = i * i thay vì j = 2 * i vì?",
   "o": [
    "Các bội nhỏ hơn i*i đã được đánh dấu bởi các số nguyên tố nhỏ hơn",
    "Để tránh tràn mảng",
    "Để số nguyên tố i không bị đánh dấu",
    "Vì mảng chỉ lưu số chính phương"
   ],
   "a": 0,
   "e": "Bội k*i với k < i có ước nguyên tố nhỏ hơn i nên đã bị loại trước đó."
  },
  {
   "q": "Đọc code factorial iterative bằng int:\nint r = 1; for (int i = 2; i <= 13; i++) r *= i;\nĐiều gì xảy ra?",
   "o": [
    "Ném ArithmeticException",
    "Kết quả chính xác 6227020800",
    "Ném StackOverflowError",
    "Tràn số: 13! = 6.227.020.800 vượt Integer.MAX_VALUE, kết quả sai (không ném ngoại lệ)"
   ],
   "a": 3,
   "e": "Phép nhân int tràn âm thầm (wrap-around); 12! là giá trị lớn nhất còn vừa int."
  },
  {
   "q": "Space complexity của factorial đệ quy so với lặp là?",
   "o": [
    "Cả hai O(1)",
    "Đệ quy O(n) do call stack, lặp O(1)",
    "Đệ quy O(1), lặp O(n)",
    "Cả hai O(n)"
   ],
   "a": 1,
   "e": "Mỗi lời gọi đệ quy chiếm một stack frame."
  },
  {
   "q": "Khi nào nên dùng BigInteger để tính factorial?",
   "o": [
    "Chỉ khi n là số lẻ",
    "Khi kết quả vượt phạm vi long (n >= 21), ví dụ factorial(100)",
    "Khi cần chạy nhanh hơn dùng int",
    "Khi n nhỏ hơn 10"
   ],
   "a": 1,
   "e": "BigInteger có độ chính xác tùy ý nhưng chậm hơn kiểu nguyên thủy; long tràn từ 21!."
  },
  {
   "q": "Đọc code reverse(int x) trong tài liệu: reverse(120) và reverse(-123) trả về?",
   "o": [
    "021 và -321",
    "21 và 321",
    "1 và -123",
    "21 và -321"
   ],
   "a": 3,
   "e": "Chữ số 0 đầu bị mất khi đảo; dấu âm giữ nguyên vì % và / của Java giữ dấu."
  },
  {
   "q": "reverse(1534236469) trả về 0 vì lý do?",
   "o": [
    "Số đảo 9646324351 vượt Integer.MAX_VALUE nên bị phát hiện overflow",
    "Số đầu vào là số âm",
    "Số đầu vào là số nguyên tố",
    "Vòng lặp while kết thúc sớm vì x == 0"
   ],
   "a": 0,
   "e": "Kiểm tra reversed > MAX_VALUE/10 trước khi nhân giúp phát hiện tràn mà không dùng long."
  },
  {
   "q": "Time complexity của reverse(int x) là?",
   "o": [
    "O(x)",
    "O(1) vì int có kích thước cố định nên luôn chạy 10 lần",
    "O(log x) - tỉ lệ với số chữ số",
    "O(x²)"
   ],
   "a": 2,
   "e": "Mỗi vòng lặp bỏ một chữ số; số chữ số xấp xỉ log10(x)."
  },
  {
   "q": "isPerfect(28) với brute force (sum=1; i từ 2 đến i*i<=n) tính sum như thế nào?",
   "o": [
    "1 + 2 + 4 + 7 + 14 + 28 = 56 nên trả về false",
    "1 + 2 + 4 = 7 nên trả về false",
    "1 + (2+14) + (4+7) = 28 nên trả về true",
    "1 + 14 = 15 nên trả về false"
   ],
   "a": 2,
   "e": "i đi từ 2 đến 5 (5*5<=28): i=2 cộng 2 và 14; i=4 cộng 4 và 7."
  },
  {
   "q": "Vì sao isPerfect có điều kiện if (i != n / i)?",
   "o": [
    "Tránh cộng một ước hai lần khi n là số chính phương",
    "Tránh chia cho 0",
    "Để bỏ qua ước là số nguyên tố",
    "Để tăng tốc cho số chẵn"
   ],
   "a": 0,
   "e": "Nếu i == n/i thì cặp ước trùng nhau và chỉ được cộng một lần."
  },
  {
   "q": "Danh sách {6, 28, 496, 8128, 33550336} trong cách giải bằng công thức Euclid là gì?",
   "o": [
    "Các số nguyên tố Mersenne nhỏ hơn 2^31",
    "Năm số Fibonacci đầu tiên",
    "Các số chính phương hoàn hảo",
    "Tất cả các số hoàn hảo nằm trong phạm vi int"
   ],
   "a": 3,
   "e": "Các số hoàn hảo chẵn dạng 2^(p-1)(2^p - 1); chỉ 5 số đầu nằm trong int nên có thể tra bảng bằng binarySearch."
  },
  {
   "q": "Đọc code:\nint a = 48, b = 18;\nwhile (b != 0) { int t = b; b = a % b; a = t; }\nSystem.out.println(a);\nOutput?",
   "o": [
    "12",
    "6",
    "18",
    "3"
   ],
   "a": 1,
   "e": "(48,18) -> (18,12) -> (12,6) -> (6,0) nên GCD = 6."
  },
  {
   "q": "Độ phức tạp thời gian của thuật toán Euclid tìm GCD(a, b) là?",
   "o": [
    "O(min(a, b))",
    "O(log(min(a, b)))",
    "O(a + b)",
    "O(1)"
   ],
   "a": 1,
   "e": "Mỗi hai bước giá trị giảm ít nhất một nửa."
  },
  {
   "q": "Phát biểu nào về lcm(int a, int b) = (a * b) / gcd(a, b) là đúng?",
   "o": [
    "Luôn đúng cho mọi int vì kết quả chia trước khi lưu",
    "Chỉ sai khi a hoặc b bằng 0 vì gcd = 0",
    "Không thể tràn vì GCD nhỏ hơn a và b",
    "Có thể tràn int ở phép a * b; nên dùng a / gcd * b hoặc long"
   ],
   "a": 3,
   "e": "a * b được tính trước khi chia và có thể vượt int; chia trước giúp giảm rủi ro."
  },
  {
   "q": "Đoạn code Math.gcd(a, b) trong tài liệu có vấn đề gì?",
   "o": [
    "Lớp java.lang.Math không có phương thức gcd; cần BigInteger.gcd hoặc tự cài Euclid",
    "Không có vấn đề, Math.gcd tồn tại từ Java 8",
    "Chỉ chạy với kiểu long",
    "Chỉ chạy khi hai số cùng dấu"
   ],
   "a": 0,
   "e": "JDK chỉ cung cấp BigInteger.gcd, không có Math.gcd."
  },
  {
   "q": "Tính lcm(12, 8) theo công thức Euclid là bao nhiêu?",
   "o": [
    "96",
    "4",
    "24",
    "48"
   ],
   "a": 2,
   "e": "gcd(12,8)=4 nên lcm = 12*8/4 = 24."
  }
 ]
};
