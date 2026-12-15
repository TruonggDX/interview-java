window.QUIZ_DATA = window.QUIZ_DATA || {};
window.QUIZ_DATA["t39"] = {
 "essays": [
  {
   "q": "Reverse Linked List (iterative): ý tưởng và độ phức tạp?",
   "a": "Dùng ba biến prev (null ban đầu), current (head) và nextTemp. Mỗi bước lưu nextTemp = current.next, đảo con trỏ current.next = prev, rồi tiến prev = current, current = nextTemp. Khi current == null thì prev là head mới. Time O(n), space O(1).",
   "kw": [
    [
     "prev"
    ],
    [
     "current",
     "cur"
    ],
    [
     "next",
     "con trỏ"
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
   "q": "Lấy N node cuối của linked list (vd 3 node cuối của list 1000 node) bằng Two Pointers: ý tưởng?",
   "a": "Cho con trỏ fast đi trước n bước (nếu list ngắn hơn n thì trả về null), sau đó cho fast và slow cùng di chuyển từng bước cho tới khi fast tới cuối (null). Lúc đó slow đang ở node thứ n tính từ cuối, và từ slow đến hết list là n phần tử cuối. Chỉ một lượt duyệt: time O(n), space O(1), không cần biết trước độ dài.",
   "kw": [
    [
     "two pointers",
     "hai con trỏ",
     "fast",
     "slow"
    ],
    [
     "n bước",
     "cách nhau",
     "khoảng cách"
    ],
    [
     "một lượt",
     "one pass",
     "o(n)"
    ],
    [
     "o(1)"
    ]
   ]
  },
  {
   "q": "Phát hiện cycle trong linked list bằng thuật toán Floyd: ý tưởng và vì sao hai con trỏ luôn gặp nhau?",
   "a": "Dùng slow đi 1 bước và fast đi 2 bước mỗi lần. Nếu không có cycle thì fast gặp null; nếu có cycle thì cả hai vào vòng và khoảng cách giữa chúng giảm 1 sau mỗi bước nên chắc chắn gặp nhau (slow == fast). Time O(n), space O(1), tốt hơn dùng HashSet lưu node đã thăm (O(n) space).",
   "kw": [
    [
     "floyd",
     "tortoise",
     "hare",
     "fast",
     "slow"
    ],
    [
     "1 bước",
     "2 bước",
     "một bước",
     "hai bước"
    ],
    [
     "gặp nhau",
     "meet",
     "slow == fast"
    ],
    [
     "o(1)"
    ],
    [
     "hashset"
    ]
   ]
  },
  {
   "q": "Tìm node giữa của linked list: ý tưởng, và khi có hai node giữa thì trả về node nào?",
   "a": "Dùng slow đi 1 bước, fast đi 2 bước; khi fast tới cuối (fast == null hoặc fast.next == null) thì slow ở giữa. Với list độ dài chẵn, vòng lặp này trả về node giữa thứ hai (vd 1->2->3->4->5->6 trả về 4). Time O(n), space O(1).",
   "kw": [
    [
     "slow",
     "fast"
    ],
    [
     "2 bước",
     "gấp đôi",
     "hai bước"
    ],
    [
     "node thứ hai",
     "thứ hai",
     "second"
    ],
    [
     "o(n)"
    ]
   ]
  },
  {
   "q": "Merge Two Sorted Lists: giải thuật với dummy head, độ phức tạp, và vai trò của dummy node?",
   "a": "Tạo dummy node và con trỏ tail. Trong khi cả hai list còn node, so sánh l1.val và l2.val, nối node nhỏ hơn (<= để giữ stable) vào tail.next rồi tiến con trỏ list đó và tail. Khi một list hết thì nối phần còn lại của list kia. Dummy giúp tránh xử lý riêng trường hợp head rỗng; kết quả là dummy.next. Time O(n+m), space O(1) vì tái sử dụng node.",
   "kw": [
    [
     "dummy"
    ],
    [
     "tail",
     "nối"
    ],
    [
     "so sánh",
     "compare",
     "nhỏ hơn"
    ],
    [
     "o(n + m)",
     "o(n+m)"
    ],
    [
     "o(1)"
    ]
   ]
  },
  {
   "q": "Remove Nth Node From End of List: ý tưởng với dummy head và hai con trỏ?",
   "a": "Tạo dummy trỏ tới head; cho fast đi n+1 bước từ dummy rồi fast và slow cùng đi tới khi fast == null. Lúc này slow đứng ngay trước node cần xóa nên gọi slow.next = slow.next.next. Dummy xử lý được trường hợp xóa chính head. Chỉ một lượt duyệt: O(n) time, O(1) space.",
   "kw": [
    [
     "dummy"
    ],
    [
     "n + 1",
     "n+1"
    ],
    [
     "fast",
     "slow",
     "hai con trỏ"
    ],
    [
     "slow.next",
     "xóa"
    ],
    [
     "o(n)"
    ]
   ]
  },
  {
   "q": "Remove Duplicates from Sorted List: thuật toán và điểm cần chú ý khi gỡ node?",
   "a": "Duyệt với cur; nếu cur.val == cur.next.val thì bỏ node trùng bằng cur.next = cur.next.next và KHÔNG tiến cur (vì node tiếp theo có thể vẫn trùng); ngược lại mới tiến cur. Time O(n), space O(1). Biến thể Remove Duplicates II (bỏ cả nhóm giá trị trùng) cần dummy head.",
   "kw": [
    [
     "cur.next",
     "bỏ",
     "skip",
     "xóa"
    ],
    [
     "không tiến",
     "chưa tiến",
     "không di chuyển",
     "else"
    ],
    [
     "o(n)"
    ],
    [
     "dummy",
     "duplicates ii",
     "biến thể"
    ]
   ]
  },
  {
   "q": "Palindrome Linked List với O(1) bộ nhớ: các bước thực hiện?",
   "a": "Tìm giữa bằng slow/fast; đảo ngược nửa sau của list; so sánh lần lượt nửa đầu với nửa sau đã đảo; (tuỳ chọn) đảo lại nửa sau để khôi phục list. Time O(n), space O(1), tốt hơn cách copy vào mảng/stack tốn O(n) bộ nhớ.",
   "kw": [
    [
     "giữa",
     "middle",
     "slow",
     "fast"
    ],
    [
     "đảo ngược",
     "reverse"
    ],
    [
     "nửa sau",
     "second half"
    ],
    [
     "so sánh",
     "compare"
    ],
    [
     "o(1)"
    ]
   ]
  },
  {
   "q": "Intersection of Two Linked Lists: kỹ thuật 'switching heads' hoạt động thế nào?",
   "a": "Hai con trỏ a, b bắt đầu ở headA, headB; khi một con trỏ đi hết list thì chuyển sang đầu list kia. Cả hai sẽ đi tổng quãng đường lenA + lenB nên đến node giao nhau cùng lúc (cùng reference), hoặc cùng thành null nếu không giao. Time O(n+m), space O(1), không cần HashSet.",
   "kw": [
    [
     "switch",
     "chuyển",
     "đổi đầu",
     "swap",
     "đầu list kia"
    ],
    [
     "lena + lenb",
     "tổng",
     "cùng độ dài",
     "bằng nhau"
    ],
    [
     "null"
    ],
    [
     "o(1)"
    ],
    [
     "reference",
     "tham chiếu"
    ]
   ]
  },
  {
   "q": "Add Two Numbers (digits ngược): thuật toán và những trường hợp đặc biệt?",
   "a": "Duyệt đồng thời hai list, sum = carry + l1.val + l2.val, tạo node mới với sum % 10 và carry = sum / 10. Vòng lặp tiếp tục khi l1, l2 hoặc carry còn khác 0 để xử lý list có độ dài khác nhau và carry cuối (vd 99 + 1 = 100). Time O(max(n,m)), space O(1) ngoài output.",
   "kw": [
    [
     "carry",
     "nhớ"
    ],
    [
     "sum % 10",
     "% 10"
    ],
    [
     "sum / 10",
     "/ 10"
    ],
    [
     "độ dài khác",
     "carry cuối",
     "dài khác nhau"
    ],
    [
     "o(max"
    ]
   ]
  },
  {
   "q": "Reverse Nodes in k-Group: ý tưởng và độ phức tạp?",
   "a": "Dùng dummy head; với mỗi nhóm, dùng getKth tìm node thứ k tính từ groupPrev; nếu thiếu (null) thì dừng vì phần còn lại < k giữ nguyên. Đảo ngược k node trong nhóm sao cho node đầu nhóm trỏ tới groupNext, rồi nối groupPrev.next = kth và cập nhật groupPrev. Mỗi node được duyệt hằng số lần nên O(n) time, O(1) space.",
   "kw": [
    [
     "nhóm",
     "group"
    ],
    [
     "getkth",
     "k node",
     "node thứ k"
    ],
    [
     "dummy"
    ],
    [
     "nối",
     "reconnect",
     "groupprev"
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
   "q": "Tìm node bắt đầu cycle (Detect Cycle Start Node): thuật toán Floyd giai đoạn 2 và vì sao đúng?",
   "a": "Giai đoạn 1: slow/fast chạy tới khi gặp nhau trong cycle. Giai đoạn 2: đặt con trỏ p về head, cho p và slow cùng đi từng bước một; chỗ gặp nhau chính là node bắt đầu cycle. Đúng vì khoảng cách từ head đến entry bằng khoảng cách từ điểm gặp đến entry (đi theo vòng, cộng bội số chu vi). Time O(n), space O(1).",
   "kw": [
    [
     "floyd",
     "slow",
     "fast"
    ],
    [
     "head",
     "đầu"
    ],
    [
     "entry",
     "bắt đầu",
     "start"
    ],
    [
     "từng bước",
     "1 bước",
     "cùng tốc độ"
    ],
    [
     "o(1)"
    ]
   ]
  },
  {
   "q": "Copy List with Random Pointer bằng HashMap: các bước và độ phức tạp? Có cách O(1) space không?",
   "a": "Lượt 1: duyệt list gốc, tạo bản sao mỗi node và lưu map[original] = clone. Lượt 2: duyệt lại, gán clone.next = map.get(cur.next) và clone.random = map.get(cur.random). Trả về map.get(head). Time O(n), space O(n) cho map. Có cách O(1) space bằng cách xen kẽ (interleave) node sao chép vào list gốc rồi tách ra.",
   "kw": [
    [
     "hashmap",
     "map"
    ],
    [
     "hai lượt",
     "2 lần",
     "two pass",
     "2 passes"
    ],
    [
     "random"
    ],
    [
     "o(n)"
    ],
    [
     "interleave",
     "xen kẽ",
     "o(1)"
    ]
   ]
  }
 ],
 "mcqs": [
  {
   "q": "Đọc code reverseList (iterative). Với 1->2->3->null, sau khi chạy xong trả về?",
   "o": [
    "Head là node 1: 3->2->1->null",
    "Head là node 3: 3->2->1->null",
    "Head là node 1 với next = null",
    "Node 2: 2->1->null"
   ],
   "a": 1,
   "e": "prev cuối vòng lặp chính là node cuối cũ (3) và trở thành head mới."
  },
  {
   "q": "Độ phức tạp của reverse linked list bằng vòng lặp là?",
   "o": [
    "Time O(n), space O(n)",
    "Time O(n²), space O(1)",
    "Time O(log n), space O(1)",
    "Time O(n), space O(1)"
   ],
   "a": 3,
   "e": "Một lượt duyệt, chỉ dùng vài con trỏ."
  },
  {
   "q": "Trong reverseList, nếu thiếu dòng ListNode nextTemp = current.next trước khi đổi con trỏ thì chuyện gì xảy ra?",
   "o": [
    "Mất tham chiếu tới phần còn lại của list, không duyệt tiếp được",
    "Không có gì xảy ra",
    "Danh sách tạo thành vòng tròn ngay",
    "Ném StackOverflowError"
   ],
   "a": 0,
   "e": "Gán current.next = prev ghi đè liên kết gốc, nên phải lưu lại trước."
  },
  {
   "q": "Gọi reverseList(null) và reverseList(single node) trả về?",
   "o": [
    "null và null",
    "Ném NullPointerException cả hai",
    "null và chính node đó",
    "Chính node đó và null"
   ],
   "a": 2,
   "e": "Với head null vòng lặp không chạy trả về prev=null; với một node, prev = node."
  },
  {
   "q": "getNthFromEnd(head, 3) trên list có 1000 node trả về node nào?",
   "o": [
    "Node thứ 997",
    "Node thứ 1000",
    "Node thứ 998 (3 node cuối bắt đầu từ node này)",
    "Node thứ 3"
   ],
   "a": 2,
   "e": "Node thứ 3 tính từ cuối là node 1000-3+1 = 998."
  },
  {
   "q": "getNthFromEnd(head, 3) trên list chỉ có 2 node trả về?",
   "o": [
    "null",
    "head",
    "Ném NullPointerException",
    "Node cuối"
   ],
   "a": 0,
   "e": "Trong vòng for, fast thành null trước khi đi đủ n bước nên hàm trả về null."
  },
  {
   "q": "getNthFromEnd(head, 1) trả về node nào?",
   "o": [
    "Node đầu tiên",
    "null",
    "Node trước node cuối",
    "Node cuối cùng của list"
   ],
   "a": 3,
   "e": "fast đi 1 bước, sau đó cả hai đi đến khi fast == null; slow dừng ở node cuối."
  },
  {
   "q": "Time và space complexity của getNthFromEnd bằng hai con trỏ là?",
   "o": [
    "O(n) và O(n)",
    "O(n) và O(1)",
    "O(n²) và O(1)",
    "O(1) và O(1)"
   ],
   "a": 1,
   "e": "Một lượt duyệt qua list, không dùng bộ nhớ phụ."
  },
  {
   "q": "Trong hasCycle (Floyd), vì sao fast di chuyển 2 bước còn slow 1 bước thì chắc chắn gặp nhau nếu có cycle?",
   "o": [
    "Vì fast luôn đi hết list rồi quay lại",
    "Mỗi bước khoảng cách giữa fast và slow trong cycle giảm đi 1",
    "Vì cả hai đều bắt đầu ở cuối list",
    "Vì slow đi nhanh hơn fast khi vào cycle"
   ],
   "a": 1,
   "e": "Khoảng cách tương đối biến thiên 1 mỗi bước nên không thể bỏ qua nhau."
  },
  {
   "q": "Điều kiện vòng lặp nào trong hasCycle giúp tránh NullPointerException?",
   "o": [
    "while (slow != fast)",
    "while (head != null)",
    "while (slow.next != null)",
    "while (fast != null && fast.next != null)"
   ],
   "a": 3,
   "e": "fast.next.next đòi hỏi cả fast và fast.next khác null."
  },
  {
   "q": "Ngoài Floyd, cách nào khác phát hiện cycle và đánh đổi?",
   "o": [
    "Dùng HashSet lưu node đã thăm: đơn giản nhưng tốn O(n) bộ nhớ",
    "Đảo ngược list: tốn O(n) bộ nhớ",
    "Sắp xếp list: tốn O(1) bộ nhớ",
    "Đếm số node: O(1) bộ nhớ nhưng sai"
   ],
   "a": 0,
   "e": "Floyd O(1) space; HashSet O(n) space."
  },
  {
   "q": "Với list 1->2->3->4->5->6, middleNode (slow/fast) trả về node nào?",
   "o": [
    "Node 3",
    "Node 5",
    "Node 4",
    "Node 2"
   ],
   "a": 2,
   "e": "Độ dài chẵn nên trả về node giữa thứ hai: slow đi 3 bước."
  },
  {
   "q": "Với list 1->2->3->4->5, middleNode trả về?",
   "o": [
    "Node 2",
    "Node 4",
    "Node 3",
    "Node 5"
   ],
   "a": 2,
   "e": "fast: 1->3->5, slow: 1->2->3; fast.next == null thì dừng, slow ở node 3."
  },
  {
   "q": "Đọc code mergeTwoLists: l1 = 1->2->4, l2 = 1->3->4. Kết quả?",
   "o": [
    "1->1->2->3->4->4",
    "1->2->4->1->3->4",
    "1->1->2->3->4",
    "4->4->3->2->1->1"
   ],
   "a": 0,
   "e": "Luôn nối node nhỏ hơn; khi bằng nhau lấy từ l1 do dùng <=."
  },
  {
   "q": "Vì sao mergeTwoLists dùng dummy node?",
   "o": [
    "Để list kết quả có thêm 1 node 0",
    "Để tăng tốc độ so sánh",
    "Để tránh mất dữ liệu của l1, l2",
    "Để không phải xử lý riêng việc gán head ban đầu"
   ],
   "a": 3,
   "e": "Dummy cho tail một điểm bắt đầu hợp lệ nên code đơn giản."
  },
  {
   "q": "Space complexity của mergeTwoLists iterative trong tài liệu là?",
   "o": [
    "O(n + m) vì tạo node mới",
    "O(1) vì chỉ nối lại các node sẵn có",
    "O(n) cho stack đệ quy",
    "O(log n)"
   ],
   "a": 1,
   "e": "Không tạo node mới (ngoài dummy), chỉ đổi con trỏ next."
  },
  {
   "q": "removeNthFromEnd cho [1,2,3,4,5], n = 2 cho kết quả?",
   "o": [
    "[1,2,3,4]",
    "[1,2,3,5]",
    "[2,3,4,5]",
    "[1,3,4,5]"
   ],
   "a": 1,
   "e": "Node thứ 2 từ cuối là 4 bị xóa."
  },
  {
   "q": "Với list [1] và n = 1, removeNthFromEnd trả về?",
   "o": [
    "Node 1",
    "Ném NullPointerException",
    "dummy",
    "null (list rỗng)"
   ],
   "a": 3,
   "e": "slow dừng ở dummy, slow.next = slow.next.next = null nên dummy.next = null; nhờ dummy xử lý được xóa head."
  },
  {
   "q": "Trong removeNthFromEnd, tại sao fast đi n + 1 bước thay vì n?",
   "o": [
    "Để slow dừng tại node ngay TRƯỚC node cần xóa",
    "Vì index bắt đầu từ 1",
    "Để tránh vòng lặp vô hạn",
    "Vì dummy chiếm thêm 1 node cuối"
   ],
   "a": 0,
   "e": "Cần node trước để gán slow.next = slow.next.next."
  },
  {
   "q": "deleteDuplicates cho 1->1->2->3->3 trả về?",
   "o": [
    "1->2->3->3",
    "2",
    "1->2->3",
    "1->1->2->3"
   ],
   "a": 2,
   "e": "Mỗi giá trị chỉ giữ một lần."
  },
  {
   "q": "Trong deleteDuplicates, vì sao khi cur.val == cur.next.val ta không tiến cur?",
   "o": [
    "Vì sẽ gây NullPointerException",
    "Vì cur luôn cần quay lại đầu list",
    "Vì node mới cur.next có thể vẫn trùng với cur (ví dụ 1->1->1)",
    "Vì không cần so sánh nữa"
   ],
   "a": 2,
   "e": "Chỉ tiến cur khi hai node kế nhau khác giá trị."
  },
  {
   "q": "Biến thể Remove Duplicates II (xóa mọi giá trị xuất hiện lặp) khác gì so với bài trong tài liệu?",
   "o": [
    "Cần dummy head và xóa cả nhóm giá trị trùng",
    "Cần sắp xếp lại list trước",
    "Chỉ cần đổi == thành !=",
    "Phải dùng HashSet bắt buộc"
   ],
   "a": 0,
   "e": "Vì loại bỏ cả node đầu của nhóm nên cần con trỏ prev, thường là dummy."
  },
  {
   "q": "isPalindrome(list) (reverse nửa sau) với 1->2->3->2->1 trả về?",
   "o": [
    "false",
    "Ném NullPointerException",
    "Phụ thuộc vào độ dài",
    "true"
   ],
   "a": 3,
   "e": "Slow dừng ở 3; nửa sau đảo thành 1->2->3 so với nửa đầu 1->2->3 đều khớp."
  },
  {
   "q": "isPalindrome với list 1->2 trả về?",
   "o": [
    "true",
    "false",
    "null",
    "Ném IndexOutOfBounds"
   ],
   "a": 1,
   "e": "slow ở node 2; nửa sau là [2] so với head (1) -> khác."
  },
  {
   "q": "Space complexity của isPalindrome (reverse nửa sau) là?",
   "o": [
    "O(n)",
    "O(1)",
    "O(log n)",
    "O(n/2) bằng cách dùng stack"
   ],
   "a": 1,
   "e": "Đảo ngược tại chỗ không cần bộ nhớ phụ (khác cách dùng ArrayList/Stack: O(n))."
  },
  {
   "q": "Nhược điểm của cách palindrome list đảo nửa sau mà không khôi phục là?",
   "o": [
    "Time tăng lên O(n²)",
    "Chỉ hoạt động với số chẵn node",
    "Không thể so sánh giá trị",
    "Làm thay đổi cấu trúc list đầu vào"
   ],
   "a": 3,
   "e": "Nên đảo lại nửa sau nếu cần giữ nguyên list (đặc biệt khi đa luồng)."
  },
  {
   "q": "Trong getIntersectionNode, nếu hai list KHÔNG giao nhau thì vòng while kết thúc khi nào và trả về gì?",
   "o": [
    "Khi a và b cùng null; trả về null",
    "Lặp vô hạn",
    "Khi a == headB",
    "Ném NullPointerException"
   ],
   "a": 0,
   "e": "Mỗi con trỏ đi lenA + lenB bước rồi cùng null nên a == b == null."
  },
  {
   "q": "Giao nhau của hai linked list được xét theo tiêu chí nào?",
   "o": [
    "Cùng giá trị val",
    "Cùng giá trị và cùng vị trí",
    "Cùng tham chiếu (reference) tới một node, không phải cùng giá trị",
    "Cùng giá trị hashCode"
   ],
   "a": 2,
   "e": "Điều kiện a != b so sánh tham chiếu node."
  },
  {
   "q": "addTwoNumbers: (2->4->3) + (5->6->4) trả về?",
   "o": [
    "8->0->7",
    "7->8->0",
    "7->0->8",
    "0->8->7"
   ],
   "a": 2,
   "e": "342 + 465 = 807 được lưu theo thứ tự chữ số ngược: 7->0->8."
  },
  {
   "q": "addTwoNumbers: (9->9) + (1) trả về?",
   "o": [
    "0->0->1",
    "0->0",
    "1->0->0",
    "9->9->1"
   ],
   "a": 0,
   "e": "99 + 1 = 100 theo thứ tự ngược là 0->0->1; carry cuối tạo thêm node nhờ điều kiện carry != 0."
  },
  {
   "q": "Tại sao điều kiện while trong addTwoNumbers có cả carry != 0?",
   "o": [
    "Để tránh NullPointerException",
    "Để dừng vòng lặp sớm",
    "Để xử lý số âm",
    "Để tạo thêm node cho carry còn lại sau khi cả hai list đã hết"
   ],
   "a": 3,
   "e": "Ví dụ 5 + 5 = 10 cần thêm node 1 ở cuối."
  },
  {
   "q": "reverseKGroup(1->2->3->4->5, k=2) trả về?",
   "o": [
    "2->1->4->3",
    "2->1->4->3->5",
    "5->4->3->2->1",
    "1->2->3->4->5"
   ],
   "a": 1,
   "e": "Hai nhóm (1,2) và (3,4) đảo; nhóm còn lại (5) < k nên giữ nguyên."
  },
  {
   "q": "reverseKGroup(1->2->3->4->5, k=3) trả về?",
   "o": [
    "3->2->1->5->4",
    "3->2->1->4->5",
    "1->2->3->5->4",
    "5->4->3->2->1"
   ],
   "a": 1,
   "e": "Nhóm 1->2->3 đảo; còn lại 4->5 (2 node < 3) giữ nguyên."
  },
  {
   "q": "Trong reverseKGroup, getKth trả về null có ý nghĩa gì?",
   "o": [
    "List bị vòng",
    "Đã đảo xong mọi nhóm",
    "Cần đảo k - 1 node",
    "Số node còn lại ít hơn k nên không đảo nhóm này và kết thúc"
   ],
   "a": 3,
   "e": "Yêu cầu của bài: nhóm cuối < k thì giữ nguyên."
  },
  {
   "q": "Trong detectCycle, sau khi slow == fast, vì sao đặt p = head và cho p, slow cùng đi 1 bước?",
   "o": [
    "Khoảng cách từ head đến entry bằng khoảng cách từ điểm gặp đến entry (theo vòng)",
    "Vì p cần đi gấp đôi slow",
    "Để đếm độ dài list",
    "Để xóa cycle"
   ],
   "a": 0,
   "e": "Đó là bằng chứng toán học của Floyd; nơi gặp nhau là entry của cycle."
  },
  {
   "q": "detectCycle trên list không có cycle trả về?",
   "o": [
    "head",
    "node cuối",
    "null",
    "Ném ngoại lệ"
   ],
   "a": 2,
   "e": "fast chạm null nên thoát vòng lặp và trả về null."
  },
  {
   "q": "Đọc code: list 3->2->0->-4 với đuôi nối về node 2. Hàm detectCycle trả về node có giá trị?",
   "o": [
    "3",
    "0",
    "2",
    "-4"
   ],
   "a": 2,
   "e": "Cycle bắt đầu tại node có giá trị 2 (index 1)."
  },
  {
   "q": "Copy List with Random Pointer bằng HashMap có độ phức tạp?",
   "o": [
    "Time O(n), space O(n)",
    "Time O(n), space O(1)",
    "Time O(n²), space O(1)",
    "Time O(n log n), space O(n)"
   ],
   "a": 0,
   "e": "Hai lượt duyệt; map chứa n cặp node gốc -> bản sao."
  },
  {
   "q": "Vì sao copyRandomList cần hai lượt duyệt (không gán next/random ngay trong lượt đầu)?",
   "o": [
    "Vì HashMap không cho put và get cùng lúc",
    "Để tăng tốc độ",
    "Vì random luôn là null ở lượt đầu",
    "Vì node mà next/random trỏ tới có thể chưa được tạo bản sao ở lượt đầu"
   ],
   "a": 3,
   "e": "Phải tạo đủ mọi bản sao trước rồi mới nối được các tham chiếu."
  },
  {
   "q": "Tại sao Map trong copyRandomList dùng chính RandomNode gốc làm key (không dùng val)?",
   "o": [
    "Vì val luôn là null",
    "Vì val có thể trùng nhau; cần phân biệt từng node theo tham chiếu (identity)",
    "Vì HashMap chỉ hỗ trợ key là object",
    "Vì tiết kiệm bộ nhớ hơn"
   ],
   "a": 1,
   "e": "Hai node có thể cùng val nhưng là hai node khác nhau; RandomNode không override equals nên dùng identity."
  }
 ]
};
