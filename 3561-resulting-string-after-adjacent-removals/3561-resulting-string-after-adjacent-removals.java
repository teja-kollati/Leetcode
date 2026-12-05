class Solution {
    public String resultingString(String s) {
        StringBuilder sb = new StringBuilder(s.length());

        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            int len = sb.length();
            
            if (len > 0 && (Math.abs(sb.charAt(len - 1) - ch) == 1 || Math.abs(sb.charAt(len - 1) - ch) == 25)) {
                sb.deleteCharAt(len - 1);
            } else {
                sb.append(ch);
            }
        }

        return sb.toString();
    }
}
