window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t38"] = {
 "essays": [
  {
   "q": "Two Sum: ý tưởng tối ưu O(n) với HashMap là gì? Vì sao kiểm tra complement trước khi put?",
   "a": "Duyệt mảng một lần, với mỗi nums[i] tính complement = target - nums[i] và kiểm tra trong HashMap (giá trị -> chỉ số) xem đã thấy complement chưa; nếu có trả về hai chỉ số, nếu chưa thì put nums[i]. Kiểm tra trước khi put để không dùng cùng một phần tử hai lần. Time O(n), space O(n); cách brute force hai vòng lặp là O(n²).",
   "kw": [
    [
     "hashmap",
     "map"
    ],
    [
     "complement",
     "target -",
     "hiệu"
    ],
    [
     "o(n)"
    ],
    [
     "một lần",
     "one pass",
     "duyệt"
    ],
    [
     "chỉ số",
     "index"
    ]
   ]
  },
  {
   "q": "Longest Substring Without Repeating Characters: giải thích kỹ thuật Sliding Window và độ phức tạp.",
   "a": "Dùng hai con trỏ left, right tạo cửa sổ và một HashSet chứa ký tự trong cửa sổ. Nếu s[right] chưa có trong set thì thêm vào, cập nhật maxLength = right-left+1 và tăng right; nếu đã có thì xóa s[left] khỏi set và tăng left cho đến khi hết trùng. Mỗi ký tự được thăm tối đa 2 lần nên time O(n), space O(k) với k là số ký tự khác nhau.",
   "kw": [
    [
     "sliding window",
     "cửa sổ trượt",
     "window"
    ],
    [
     "hashset",
     "set"
    ],
    [
     "left",
     "right",
     "hai con trỏ"
    ],
    [
     "o(n)"
    ],
    [
     "o(k)",
     "ký tự duy nhất",
     "unique"
    ]
   ]
  },
  {
   "q": "Product of Array Except Self: làm thế nào không dùng phép chia và đạt O(n)?",
   "a": "Với mỗi i, answer[i] = tích các phần tử bên trái (prefix) * tích các phần tử bên phải (suffix). Lượt đầu tính prefix lưu thẳng vào answer; lượt hai duyệt từ cuối với biến suffixProduct, nhân vào answer[i] rồi cập nhật suffixProduct *= nums[i]. Time O(n), space O(1) nếu không tính mảng kết quả.",
   "kw": [
    [
     "prefix",
     "tiền tố"
    ],
    [
     "suffix",
     "hậu tố"
    ],
    [
     "không chia",
     "division",
     "phép chia"
    ],
    [
     "o(n)"
    ],
    [
     "o(1)"
    ]
   ]
  },
  {
   "q": "Find First and Last Position in Sorted Array: thuật toán và độ phức tạp?",
   "a": "Dùng hai lần binary search: một lần tìm biên trái (khi nums[mid]==target ghi lại mid rồi tiếp tục tìm bên trái, high = mid-1), một lần tìm biên phải (low = mid+1). Nếu không tìm thấy trả về [-1,-1]. Time O(log n), space O(1); tốt hơn việc tìm một vị trí rồi mở rộng tuyến tính (tệ nhất O(n)).",
   "kw": [
    [
     "binary search",
     "nhị phân"
    ],
    [
     "hai lần",
     "two",
     "first",
     "last"
    ],
    [
     "o(log n)",
     "log n"
    ],
    [
     "[-1",
     "-1"
    ]
   ]
  },
  {
   "q": "Remove Duplicates from Sorted Array in-place: ý tưởng Two Pointers?",
   "a": "Vì mảng đã sắp xếp nên phần tử trùng nằm cạnh nhau. Dùng con trỏ insertIndex chỉ vị trí ghi tiếp theo (bắt đầu từ 1) và con trỏ i duyệt; nếu nums[i] != nums[i-1] thì gán nums[insertIndex++] = nums[i]. Trả về insertIndex là độ dài mới. Time O(n), space O(1).",
   "kw": [
    [
     "two pointers",
     "hai con trỏ",
     "insertindex"
    ],
    [
     "đã sắp xếp",
     "sorted",
     "cạnh nhau"
    ],
    [
     "in-place",
     "tại chỗ"
    ],
    [
     "o(n)"
    ],
    [
     "o(1)"
    ]
   ]
  },
  {
   "q": "Reverse a String bằng Two Pointers: các bước và độ phức tạp?",
   "a": "Chuyển chuỗi thành char[] (vì String immutable), đặt left = 0, right = length-1 rồi hoán đổi hai ký tự và di chuyển hai con trỏ vào giữa cho đến khi left >= right; cuối cùng tạo String mới từ mảng. Time O(n), space O(n) cho mảng char.",
   "kw": [
    [
     "two pointers",
     "hai con trỏ",
     "left",
     "right"
    ],
    [
     "char[]",
     "tochararray",
     "mảng char"
    ],
    [
     "hoán đổi",
     "swap"
    ],
    [
     "o(n)"
    ],
    [
     "immutable",
     "bất biến"
    ]
   ]
  },
  {
   "q": "Contains Duplicate: giải bằng HashSet thế nào? So sánh với cách sắp xếp?",
   "a": "Duyệt từng phần tử và gọi set.add(n); add trả về false nếu phần tử đã tồn tại -> có trùng, trả về true. Time O(n), space O(n). Cách thay thế: sắp xếp rồi so sánh phần tử kề nhau - O(n log n) time nhưng tiết kiệm bộ nhớ hơn (O(1) nếu sort in-place).",
   "kw": [
    [
     "hashset",
     "set"
    ],
    [
     "add",
     "trả về false"
    ],
    [
     "o(n)"
    ],
    [
     "sắp xếp",
     "sort",
     "o(n log n)"
    ]
   ]
  },
  {
   "q": "Move Zeroes in-place giữ thứ tự tương đối: ý tưởng?",
   "a": "Dùng con trỏ insert: duyệt mảng, mỗi phần tử khác 0 gán vào nums[insert++]; sau đó điền 0 cho các vị trí còn lại từ insert đến hết mảng. Giữ nguyên thứ tự các phần tử khác 0. Time O(n), space O(1).",
   "kw": [
    [
     "two pointers",
     "con trỏ",
     "insert"
    ],
    [
     "khác 0",
     "non-zero",
     "!= 0"
    ],
    [
     "điền 0",
     "fill",
     "cuối"
    ],
    [
     "o(n)"
    ],
    [
     "o(1)"
    ]
   ]
  },
  {
   "q": "Rotate Array sang phải k bước in-place: giải thuật đảo ngược 3 lần hoạt động ra sao?",
   "a": "Đầu tiên k = k % n (vì k có thể lớn hơn n). Sau đó reverse toàn mảng, reverse k phần tử đầu, reverse n-k phần tử còn lại. Ví dụ [1..7], k=3: đảo cả mảng 7654321, đảo 3 phần tử đầu thành 5674321, rồi đảo 4 phần tử cuối thành 5671234, kết quả [5,6,7,1,2,3,4]. Time O(n), space O(1).",
   "kw": [
    [
     "reverse",
     "đảo"
    ],
    [
     "k % n",
     "k%n",
     "modulo",
     "chia lấy dư"
    ],
    [
     "ba lần",
     "3 lần",
     "toàn mảng"
    ],
    [
     "o(n)"
    ],
    [
     "o(1)"
    ]
   ]
  },
  {
   "q": "Maximum Subarray: giải thích thuật toán Kadane.",
   "a": "Duy trì curr là tổng lớn nhất của subarray kết thúc tại vị trí hiện tại: curr = max(nums[i], curr + nums[i]) (hoặc bắt đầu subarray mới hoặc nối tiếp), và best là giá trị lớn nhất từng gặp của curr. Khởi tạo bằng nums[0] để xử lý được mảng toàn số âm. Time O(n), space O(1).",
   "kw": [
    [
     "kadane"
    ],
    [
     "curr",
     "hiện tại",
     "kết thúc tại"
    ],
    [
     "max",
     "best"
    ],
    [
     "o(n)"
    ],
    [
     "bắt đầu",
     "nối tiếp",
     "mới"
    ]
   ]
  },
  {
   "q": "Valid Anagram: ý tưởng đếm ký tự và độ phức tạp? Cách xử lý Unicode?",
   "a": "Nếu độ dài khác nhau thì false. Dùng mảng int[26]: với mỗi vị trí tăng count của ký tự s và giảm count của ký tự t, cuối cùng mọi phần tử phải bằng 0. Time O(n), space O(1) (26 ký tự). Với Unicode hoặc ký tự ngoài a-z cần dùng Map<Character,Integer>.",
   "kw": [
    [
     "đếm",
     "count",
     "frequency",
     "tần suất"
    ],
    [
     "int[26]",
     "26"
    ],
    [
     "độ dài",
     "length"
    ],
    [
     "o(n)"
    ],
    [
     "unicode",
     "map"
    ]
   ]
  },
  {
   "q": "Longest Palindromic Substring bằng Expand Around Center: ý tưởng và độ phức tạp?",
   "a": "Mỗi vị trí i có thể là tâm của palindrome độ dài lẻ (expand(i,i)) hoặc chẵn (expand(i,i+1)). Từ tâm mở rộng ra hai phía chừng nào hai ký tự còn bằng nhau, lấy độ dài lớn nhất và cập nhật start/end. Time O(n²), space O(1) - tốt hơn DP O(n²) space; thuật toán Manacher đạt O(n).",
   "kw": [
    [
     "expand",
     "mở rộng"
    ],
    [
     "tâm",
     "center"
    ],
    [
     "lẻ",
     "chẵn",
     "odd",
     "even"
    ],
    [
     "o(n²)",
     "o(n^2)",
     "n2"
    ],
    [
     "o(1)",
     "manacher"
    ]
   ]
  },
  {
   "q": "So sánh hai kỹ thuật Two Pointers và Sliding Window qua các bài trong chủ đề này.",
   "a": "Two Pointers dùng hai chỉ số di chuyển trên mảng/chuỗi (từ hai đầu như Reverse String, hoặc cùng chiều kiểu reader/writer như Remove Duplicates, Move Zeroes) để giảm từ O(n²) xuống O(n). Sliding Window là dạng two pointers cùng chiều duy trì một đoạn liên tục thỏa điều kiện (như Longest Substring Without Repeating) và mở rộng/thu hẹp cửa sổ để tính tối ưu trong O(n).",
   "kw": [
    [
     "two pointers",
     "hai con trỏ"
    ],
    [
     "sliding window",
     "cửa sổ"
    ],
    [
     "o(n)"
    ],
    [
     "liên tục",
     "đoạn",
     "window",
     "cửa sổ"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Two Sum với nums = [2,7,11,15], target = 9 bằng HashMap trả về?",
   "o": [
    "[1, 0]",
    "[0, 1]",
    "[0, 2]",
    "[7, 2]"
   ],
   "a": 1,
   "e": "i=0: complement 7 chưa có, put(2,0). i=1: complement 2 có ở chỉ số 0 -> [0,1] (chỉ số cũ trước, chỉ số hiện tại sau)."
  },
  {
   "q": "Với nums = [3,2,4], target = 6, twoSum bằng HashMap trả về?",
   "o": [
    "[0, 0]",
    "[0, 1]",
    "[0, 2]",
    "[1, 2]"
   ],
   "a": 3,
   "e": "3 + 3 sẽ dùng một phần tử hai lần; vì kiểm tra trước khi put nên chỉ ghép 2 (index 1) với 4 (index 2)."
  },
  {
   "q": "Với nums = [3,3], target = 6, twoSum trả về?",
   "o": [
    "[0, 1]",
    "[0, 0]",
    "Ném IllegalArgumentException",
    "[1, 0]"
   ],
   "a": 0,
   "e": "i=0 put(3,0); i=1 complement 3 có trong map -> [0,1]. Nhờ kiểm tra trước khi put nên không dùng cùng index."
  },
  {
   "q": "Độ phức tạp của Two Sum bằng HashMap là?",
   "o": [
    "Time O(n²), space O(1)",
    "Time O(n log n), space O(1)",
    "Time O(n), space O(n)",
    "Time O(n), space O(1)"
   ],
   "a": 2,
   "e": "Một lượt duyệt, map lưu tối đa n phần tử."
  },
  {
   "q": "Nếu Two Sum bị đổi để mảng đã sắp xếp và cần space O(1), cách nào phù hợp?",
   "o": [
    "Dùng thêm HashMap",
    "Chạy brute force hai vòng for",
    "Two pointers hai đầu mảng, di chuyển theo so sánh tổng với target",
    "Dùng đệ quy có memo"
   ],
   "a": 2,
   "e": "Mảng đã sắp xếp cho phép two pointers: tổng nhỏ thì tăng left, lớn thì giảm right, O(n) time, O(1) space."
  },
  {
   "q": "Cho code lengthOfLongestSubstring (sliding window + HashSet). Với s = \"pwwkew\" kết quả là?",
   "o": [
    "3 (substring \"wke\" hoặc \"kew\")",
    "2",
    "4",
    "6"
   ],
   "a": 0,
   "e": "Cửa sổ lớn nhất không lặp là wke/kew độ dài 3; \"pwke\" không phải substring liên tục."
  },
  {
   "q": "lengthOfLongestSubstring(\"bbbbb\") trả về?",
   "o": [
    "0",
    "5",
    "2",
    "1"
   ],
   "a": 3,
   "e": "Mọi cửa sổ không lặp chỉ có thể chứa đúng một ký tự b."
  },
  {
   "q": "lengthOfLongestSubstring(\"abba\") với code HashSet trong tài liệu trả về?",
   "o": [
    "3",
    "2",
    "4",
    "1"
   ],
   "a": 1,
   "e": "Khi gặp b thứ hai phải xóa a rồi b khỏi cửa sổ; cuối cùng cửa sổ \"ba\" có độ dài 2."
  },
  {
   "q": "Vì sao sliding window cho Longest Substring có time O(n) dù có vòng while lồng điều kiện?",
   "o": [
    "Vì HashSet có thể tìm kiếm trong O(log n)",
    "Mỗi ký tự được thêm vào và bị xóa khỏi set tối đa một lần (left và right chỉ tiến lên)",
    "Vì vòng lặp chỉ chạy một nửa độ dài chuỗi",
    "Vì chuỗi luôn chỉ chứa 26 ký tự"
   ],
   "a": 1,
   "e": "Hai con trỏ không bao giờ lùi nên tổng số bước <= 2n."
  },
  {
   "q": "Space complexity của lengthOfLongestSubstring dùng HashSet là?",
   "o": [
    "O(1) luôn luôn",
    "O(n²)",
    "O(log n)",
    "O(k) với k là số ký tự khác nhau trong cửa sổ/chuỗi"
   ],
   "a": 3,
   "e": "Set chỉ chứa các ký tự duy nhất trong cửa sổ hiện tại."
  },
  {
   "q": "Đọc code productExceptSelf (prefix rồi suffix) với nums = [1,2,3,4]. Sau lượt prefix, answer là gì?",
   "o": [
    "[1, 1, 2, 6]",
    "[24, 12, 8, 6]",
    "[1, 2, 6, 24]",
    "[0, 1, 2, 6]"
   ],
   "a": 0,
   "e": "answer[i] = tích nums[0..i-1]; lượt suffix sau đó nhân thêm tích bên phải để thành [24,12,8,6]."
  },
  {
   "q": "productExceptSelf([0, 1, 2, 3]) trả về?",
   "o": [
    "[0, 0, 0, 0]",
    "[6, 6, 6, 6]",
    "[6, 0, 0, 0]",
    "[1, 0, 0, 0]"
   ],
   "a": 2,
   "e": "Chỉ vị trí chứa số 0 nhận tích 1*2*3 = 6; các vị trí khác có thừa số 0."
  },
  {
   "q": "Vì sao Product of Array Except Self không nên dùng phép chia (tổng tích / nums[i])?",
   "o": [
    "Phép chia int luôn làm tràn số",
    "Phép chia chậm hơn nhân đúng O(n) lần",
    "Sẽ lỗi khi mảng có số 0 và đề bài cấm chia",
    "Phép chia không hỗ trợ số âm"
   ],
   "a": 2,
   "e": "Chia cho 0 gây ArithmeticException và logic phải xử lý riêng các số 0; đề yêu cầu không dùng chia."
  },
  {
   "q": "Space complexity của productExceptSelf (trong tài liệu) là?",
   "o": [
    "O(1) không tính mảng kết quả",
    "O(n) do mảng prefix và suffix riêng",
    "O(n²)",
    "O(log n)"
   ],
   "a": 0,
   "e": "Tái sử dụng mảng answer cho prefix và chỉ dùng một biến suffixProduct."
  },
  {
   "q": "Với nums = [5,7,7,8,8,8,10], target = 8, searchRange trả về?",
   "o": [
    "[3, 3]",
    "[4, 5]",
    "[3, 6]",
    "[3, 5]"
   ],
   "a": 3,
   "e": "Vị trí đầu tiên của 8 là index 3, cuối cùng là index 5."
  },
  {
   "q": "Với nums = [5,7,7,8,8,10], target = 6, searchRange trả về?",
   "o": [
    "[0, 0]",
    "[-1, -1]",
    "[1, 1]",
    "Ném ngoại lệ"
   ],
   "a": 1,
   "e": "findBound(first) trả về -1 nên trả về ngay [-1,-1]."
  },
  {
   "q": "Trong findBound, khi nums[mid] == target và đang tìm vị trí ĐẦU TIÊN thì làm gì?",
   "o": [
    "Trả về mid ngay lập tức",
    "Ghi nhận result = mid và đặt high = mid - 1 để tiếp tục tìm bên trái",
    "Đặt low = mid + 1 để tìm bên phải",
    "Dừng vòng lặp và kiểm tra mid - 1"
   ],
   "a": 1,
   "e": "Có thể còn target ở bên trái mid nên phải tiếp tục thu hẹp về trái, vẫn giữ result."
  },
  {
   "q": "Độ phức tạp của searchRange là O(log n). Điều gì sẽ làm nó thành O(n) trong trường hợp xấu?",
   "o": [
    "Dùng hai lần binary search",
    "Dùng mid = low + (high - low) / 2",
    "Trả về mảng {first, last}",
    "Dùng một binary search tìm một vị trí rồi mở rộng tuyến tính khi mảng toàn phần tử target"
   ],
   "a": 3,
   "e": "Mở rộng tuyến tính có thể duyệt toàn bộ n phần tử bằng nhau."
  },
  {
   "q": "removeDuplicates([1,1,2]) trả về gì và mảng nums sau đó 'nhìn' thế nào?",
   "o": [
    "Trả về 2; nums bắt đầu bằng [1, 2, ...]",
    "Trả về 3; nums là [1,1,2]",
    "Trả về 2; nums là [1,1]",
    "Trả về 1; nums là [1,...]"
   ],
   "a": 0,
   "e": "i=2: nums[2]=2 != nums[1]=1 nên ghi vào index 1; insertIndex = 2."
  },
  {
   "q": "removeDuplicates([0,0,1,1,1,2,2,3,3,4]) trả về?",
   "o": [
    "10",
    "4",
    "5",
    "6"
   ],
   "a": 2,
   "e": "Có 5 giá trị khác nhau 0,1,2,3,4; 5 phần tử đầu mảng là [0,1,2,3,4]."
  },
  {
   "q": "removeDuplicates in-place có điều kiện tiên quyết nào để hoạt động đúng?",
   "o": [
    "Mảng phải chứa số dương",
    "Mảng phải có độ dài chẵn",
    "Mảng phải đã được sắp xếp để các phần tử trùng nằm kề nhau",
    "Mảng phải chứa ít nhất 2 phần tử khác nhau"
   ],
   "a": 2,
   "e": "Thuật toán chỉ so sánh nums[i] với nums[i-1], nên cần các phần tử bằng nhau liền kề."
  },
  {
   "q": "reverseString(\"abcde\") bằng Two Pointers cần bao nhiêu lần swap?",
   "o": [
    "2 lần",
    "5 lần",
    "3 lần",
    "1 lần"
   ],
   "a": 0,
   "e": "(a,e) và (b,d); ký tự giữa c nằm yên vì left >= right."
  },
  {
   "q": "Vì sao reverseString của tài liệu có space O(n)?",
   "o": [
    "Vì dùng đệ quy",
    "Vì dùng HashMap",
    "Vì mỗi lần swap tạo một String mới",
    "Vì phải tạo mảng char (toCharArray) do String là immutable"
   ],
   "a": 3,
   "e": "toCharArray copy dữ liệu; String không thể sửa tại chỗ."
  },
  {
   "q": "Với set.add(n) trong containsDuplicate, giá trị trả về false nghĩa là gì?",
   "o": [
    "Set đã đầy",
    "Phần tử đã tồn tại trong set (phát hiện trùng)",
    "Phần tử là null",
    "Phần tử vừa được thêm thành công"
   ],
   "a": 1,
   "e": "HashSet.add trả về true nếu thêm mới, false nếu đã có."
  },
  {
   "q": "containsDuplicate có time và space complexity tương ứng là?",
   "o": [
    "O(n²) và O(1)",
    "O(n) và O(n)",
    "O(n log n) và O(n)",
    "O(n) và O(1)"
   ],
   "a": 1,
   "e": "Một lượt duyệt, set lưu tối đa n phần tử."
  },
  {
   "q": "moveZeroes([0,1,0,3,12]) cho kết quả?",
   "o": [
    "[0, 0, 1, 3, 12]",
    "[1, 0, 3, 0, 12]",
    "[12, 3, 1, 0, 0]",
    "[1, 3, 12, 0, 0]"
   ],
   "a": 3,
   "e": "Phần tử khác 0 được dồn lên đầu giữ thứ tự, các vị trí còn lại điền 0."
  },
  {
   "q": "Sau vòng for đầu tiên của moveZeroes với [0,1,0,3,12], giá trị insert và mảng là?",
   "o": [
    "insert = 3; mảng [1, 3, 12, 3, 12]",
    "insert = 3; mảng [1, 3, 12, 0, 0]",
    "insert = 5; mảng [1, 3, 12, 0, 0]",
    "insert = 2; mảng [1, 3, 0, 3, 12]"
   ],
   "a": 0,
   "e": "Ghi đè khi gặp phần tử khác 0, chưa điền 0 nên đuôi mảng còn giá trị cũ [3,12] cho tới bước while."
  },
  {
   "q": "rotate([1,2,3,4,5,6,7], 3) bằng cách đảo ngược 3 lần cho kết quả?",
   "o": [
    "[4, 5, 6, 7, 1, 2, 3]",
    "[3, 2, 1, 7, 6, 5, 4]",
    "[5, 6, 7, 1, 2, 3, 4]",
    "[1, 2, 3, 7, 6, 5, 4]"
   ],
   "a": 2,
   "e": "Đảo cả mảng: 7654321; đảo 3 đầu: 5674321; đảo 4 cuối: 5671234."
  },
  {
   "q": "rotate(nums, k) với n = 7, k = 10 thì thực chất xoay mấy bước?",
   "o": [
    "10 bước",
    "0 bước",
    "3 bước (k % n)",
    "7 bước"
   ],
   "a": 2,
   "e": "Xoay n bước trở về mảng ban đầu nên chỉ xoay k % n = 3 bước."
  },
  {
   "q": "Trong rotate, nếu k % n == 0 thì điều gì xảy ra với code trong tài liệu?",
   "o": [
    "Mảng giữ nguyên như ban đầu",
    "Ném ArrayIndexOutOfBoundsException",
    "Mảng bị đảo ngược hoàn toàn",
    "Vòng lặp vô hạn"
   ],
   "a": 0,
   "e": "Với k = 0, reverse(0,-1) có l > r nên bỏ qua; reverse(0,n-1) chạy hai lần."
  },
  {
   "q": "Maximum Subarray (Kadane) cho [-2,1,-3,4,-1,2,1,-5,4] trả về?",
   "o": [
    "7",
    "5",
    "4",
    "6"
   ],
   "a": 3,
   "e": "Subarray [4,-1,2,1] có tổng 6."
  },
  {
   "q": "maxSubArray([-3,-1,-2]) bằng Kadane khởi tạo best = curr = nums[0] trả về?",
   "o": [
    "0",
    "-1",
    "-3",
    "-6"
   ],
   "a": 1,
   "e": "Khởi tạo bằng nums[0] nên xử lý đúng mảng toàn số âm: subarray tốt nhất là [-1]; nếu khởi tạo bằng 0 sẽ sai."
  },
  {
   "q": "Công thức cập nhật curr trong Kadane là gì?",
   "o": [
    "curr = Math.max(curr, nums[i])",
    "curr = Math.max(nums[i], curr + nums[i])",
    "curr = curr + nums[i]",
    "curr = Math.min(nums[i], curr + nums[i])"
   ],
   "a": 1,
   "e": "Chọn giữa bắt đầu subarray mới tại i hoặc nối tiếp subarray trước."
  },
  {
   "q": "isAnagram(\"anagram\", \"nagaram\") và isAnagram(\"rat\", \"car\") lần lượt là?",
   "o": [
    "false và true",
    "true và true",
    "false và false",
    "true và false"
   ],
   "a": 3,
   "e": "Hai từ đầu có cùng tần suất ký tự; rat và car khác (t và c)."
  },
  {
   "q": "isAnagram(\"Abc\", \"abc\") với code int[26] và s.charAt(i) - 'a' sẽ xảy ra điều gì?",
   "o": [
    "Ném ArrayIndexOutOfBoundsException vì 'A' - 'a' = -32",
    "Trả về true",
    "Trả về false",
    "Trả về true vì không phân biệt hoa thường"
   ],
   "a": 0,
   "e": "Ký tự hoa nằm ngoài a-z nên chỉ số âm; cần chuẩn hóa hoặc dùng Map."
  },
  {
   "q": "Space complexity của isAnagram dùng int[26] là?",
   "o": [
    "O(n)",
    "O(n²)",
    "O(1) vì kích thước mảng cố định",
    "O(log n)"
   ],
   "a": 2,
   "e": "Mảng 26 phần tử không phụ thuộc độ dài chuỗi."
  },
  {
   "q": "longestPalindrome(\"babad\") bằng Expand Around Center trong tài liệu trả về?",
   "o": [
    "\"bad\"",
    "\"babad\"",
    "\"bab\" (\"aba\" cũng hợp lệ)",
    "\"a\""
   ],
   "a": 2,
   "e": "Tâm tại index 1 mở rộng được 3 ký tự; code chỉ cập nhật khi độ dài lớn hơn nên giữ \"bab\"."
  },
  {
   "q": "longestPalindrome(\"cbbd\") trả về?",
   "o": [
    "\"bb\"",
    "\"c\"",
    "\"bcb\"",
    "\"cbbd\""
   ],
   "a": 0,
   "e": "Palindrome chẵn tâm giữa hai chữ b; cần gọi expand(i, i+1)."
  },
  {
   "q": "Vì sao cần gọi cả expand(s, i, i) và expand(s, i, i + 1)?",
   "o": [
    "Một lần để tìm bên trái, một lần bên phải",
    "Một lần cho chữ hoa, một lần cho chữ thường",
    "Để tránh tràn bộ nhớ",
    "Palindrome có thể có độ dài lẻ (tâm là một ký tự) hoặc chẵn (tâm giữa hai ký tự)"
   ],
   "a": 3,
   "e": "Nếu chỉ xét tâm đơn sẽ bỏ sót palindrome độ dài chẵn như \"abba\"."
  },
  {
   "q": "Độ phức tạp của Longest Palindromic Substring bằng Expand Around Center là?",
   "o": [
    "Time O(n), space O(1)",
    "Time O(n²), space O(1)",
    "Time O(n²), space O(n²)",
    "Time O(n log n), space O(1)"
   ],
   "a": 1,
   "e": "2n-1 tâm, mỗi tâm mở rộng tối đa O(n); không dùng bảng phụ (khác với DP)."
  },
  {
   "q": "Hàm expand(s, left, right) trả về right - left - 1 vì?",
   "o": [
    "Để bỏ ký tự cuối",
    "Khi vòng while dừng, left và right đã vượt ra ngoài palindrome mỗi bên một vị trí",
    "Vì chỉ số tính từ 1",
    "Để cộng thêm ký tự giữa"
   ],
   "a": 1,
   "e": "Palindrome thực sự nằm trong (left, right) mở nên độ dài = right - left - 1."
  }
 ]
};
