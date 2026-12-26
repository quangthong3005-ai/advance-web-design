for (var i=0; i<6;i++) {
        for (var j=0; j<11;j++) {
            if(i%2==0) {
                document.write("<div class= 'square1'></div>");
            }
            else{
            document.write("<div class= 'square2'></div>");
            }
        }
        document.write("<div style='clear:both'></div>");
    }