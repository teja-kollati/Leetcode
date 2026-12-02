class Solution {
    public int countConsistentStrings(String allowed, String[] words) {
        Set<Character> allowedChars = new HashSet<>();

        for(char ch : allowed.toCharArray()){
            allowedChars.add(ch);
        }
        int count = words.length;
        for(String word: words){
            for(char ch: word.toCharArray()){
                if(!allowedChars.contains(ch)){
                    count--;
                    break;
                }
            }
        }
        return count;
    }
}