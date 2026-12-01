import { Lightbulb } from "lucide-react";
import ledPhysics from "@/assets/led-physics-explanation.asset.json";
import { Kicker, SlideLayout, delay } from "./SlideLayout";

export function LedPhysicsDetailSlide() {
  return (
    <SlideLayout>
      <div className="absolute left-[110px] top-[160px] w-[560px]">
        <Kicker tone="led">
          <Lightbulb className="h-6 w-6" /> Լուսավորության ֆիզիկա
        </Kicker>
        <h2 className="slide-title a-rise mt-10" style={delay(120)}>
          <span className="text-gradient-save">LED</span> լամպերի աշխատանքի ֆիզիկական սկզբունքը
        </h2>
      </div>
      <img
        src={ledPhysics.url}
        alt="LED լամպերի աշխատանքի վեց փուլերը՝ կիսահաղորդչային կառուցվածք, հոսանքի ուղղություն, էներգիայի արտազատում, լույսի գույն, սպիտակ լույս և էլեկտրալյումինեսցենցիա"
        className="a-fade absolute right-[90px] top-[60px] h-[960px] w-[1052px] object-contain"
        style={delay(200)}
      />
    </SlideLayout>
  );
}