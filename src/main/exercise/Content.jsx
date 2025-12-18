import { useMemo } from "react";
import { useEffect } from "react";
import { useState } from "react";

function Content(props) {
  //contoh conditional rendering tanpa else

  // UseState bisa hanya bisa gunakan 1 paramter

  const [count, setAngka] = useState(0);
  const [like, setLike] = useState(0);
  // useEffect akan diekseskusi 2 kali pada saat halamn pertama kali muncul
  // dan dia tidak bisa diberi return function
  useEffect(() => {
    if (count != 0) {
      let text = `ini merupakan teks yang muncul dengan use effect, dengan klik ke ${count}`;
      console.log(text);
      $("#divuseEffect").html(text);
    }
  }, [count]);

  function likeCounter() {
    console.log(`jumlah like adalah ${like}`);
    return like < 10 ? "like kurang dari 10" : "like lebih dari 10";
  }

  // useEffect akan diekseskusi 2 kali pada saat halamn pertama kali muncul dan pada saat button diclick
  // dan dia  bisa diberi return function
  const setDisplayClickLike = useMemo(() => likeCounter(), [like]);

  const conRend = false;
  const conRend2 = true;
  const jumlahMenu = 4;

  const Mahasiswa = [
    [(depan) => "sofyan", (tengah) => "Hadi", (akhir) => "hidayat"],
  ];

  function cekMahasiswa() {
    console.log("hai mahasiswa");
    $("#hasilCek").html("ini mahasiswa");
  }

  // let newCount = 0;
  // function clickCount() {
  //   newCount = count + 1;
  //   setAngka(newCount);
  // }

  var currentUrl = window.location.pathname;
  var path = currentUrl.split("/");
  // console.log(path[1] == "");
  // if (path[1] == "") {
  //   $("li.active-menu").removeClass("active-menu");
  //   $("#home").addClass("active-menu");
  // } else {
  //   $("li.active-menu").removeClass("active-menu");
  //   $("#" + path[1]).addClass("active-menu");
  // }

  return (
    <>
      <div class="page-content ">
        <div className="" style={{ marginTop: "200px" }}>
          <div>
            <p>ini merupakan konten utama latihan React js</p>
            {!conRend && (
              <>
                <p>baris ini dirender dengan if conditional tanpa else </p>
                {conRend2 && (
                  <p>
                    baris ini dirender dengan if conditional juga tanpa else
                  </p>
                )}
              </>
            )}
            <p>
              Contoh menggunakan ternary operator untuk kondisi if lebih dari
              satu
            </p>
            {jumlahMenu === 4 ? (
              <p>Jumlah menu adalah 4</p>
            ) : jumlahMenu === 3 ? (
              <p>Jumlah menu adalah 3</p>
            ) : (
              <p>Jumlah menu tidak diketahui</p>
            )}

            <p>baris dibawah dirender dengan percobaan looping</p>
            {/* jika array bukan array assosias pemaninggilan nilai hanya dengan vadr item saja dan index sebagai key asrray*/}
            {Mahasiswa.map((item, index) => {
              return (
                <div key={index}>
                  <div>
                    <p>
                      Mahasiswa ini namannya : <em>{item[0]("depan")}</em>
                    </p>
                  </div>
                </div>
              );
            })}

            <p>ini merupakan beris yang dicetak dengan props</p>
            <p>
              saya sangat merasa {props.feel} dihari {props.hari}
            </p>
            <p>dibawah adalah contoh pengunaan button onclick</p>
            <button onClick={() => cekMahasiswa()}>cek Mahasiswa</button>
            <p id="hasilCek"></p>
            <p>dibawah contoh pengunaan useState</p>
            <button onClick={() => setAngka(count + 1)}>
              ini Contoh count, diklik untuk menambah jumlah count
            </button>
            <p>{count} diklik</p>
            <div id="divuseEffect"></div>

            <p>dibawah contoh pemakaian useMemo</p>
            <button onClick={() => setLike(like + 1)}>
              button like ({like})
            </button>
            <div>{setDisplayClickLike}</div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Content;
