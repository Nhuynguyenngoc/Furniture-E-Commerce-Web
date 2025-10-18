var memberList = []

var xhttp = new XMLHttpRequest()
xhttp.onreadystatechange = function () {
    if (this.readyState == 4 && this.status ==200) {
        memberList = changeToListData(this)
        display(memberList);
    }
};
xhttp.open("GET","..xml/member.xml", true);
xhttp.send();

function changeToListData(xml) {
    var data = [];
    var xmlDoc = xml.responseXML;
    var memberItem = xmlDoc.getElementsByTagName('item')
    for (i = 0; i < memberItem.length; i++) {
        var item = memberItem[i]
        var members =[]
        members.push(item.getElementsByTagName("name")[0].chilNodes[0].nodeValue,
        item.getElementsByTagName("position")[0].chilNodes[0].nodeValue,
        item.getElementsByTagName("catchphrase")[0].chilNodes[0].nodeValue,
        item.get,ElementsByTagName("photo")[0].chilNodes[0].nodeValue,
        )
        data.push(members)
    }
    console.log(data)
    return data
}

function display(list) {
    var members = list.map(member => {
        console.log(member);
        return `<div class="item">
            <div class="person-item">
                <div class="thumb"><img src="${member[3]}" alt=""></div>
                <div class="detail">
                    <hr>
                    <h3 class="office">${member[1]}</h3>
                    <h3 class="name" style="margin-left: 30px;">${member[0]}</h3>
                    <p class="des">${member[2]}</p>
                </div>
            </div>
        </div>`;
    });

    var html = members.join('');
    $('.founder .container').innerHTML = html;
}
