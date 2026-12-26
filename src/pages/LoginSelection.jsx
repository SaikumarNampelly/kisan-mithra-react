import { useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import CircleButton from "@/components/ui/circle-button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import AuthSplitLayout from "../components/auth/AuthSplitLayout";
import RoleExplainerCard from "../components/auth/RoleExplainerCard";
import {
  getRoleFlipDirection,
  SIGNUP_ROLE_LIST,
  SIGNUP_ROLES_BY_KEY,
} from "../components/auth/signupRoles";
import { ROLE_ICONS } from "../components/auth/roleIcons";

function LoginSelection() {
  const navigate = useNavigate();
  const location = useLocation();

  const initialRole = SIGNUP_ROLES_BY_KEY[location.state?.role]
    ? location.state.role
    : "FARMER";
  const [roleState, setRoleState] = useState({
    role: initialRole,
    dir: 1,
    hasSwitched: false,
  });

  const selectedRole = roleState.role;
  const roleInfo =
    SIGNUP_ROLES_BY_KEY[selectedRole] ?? SIGNUP_ROLES_BY_KEY.FARMER;
  const radioRefs = useRef([]);

  const handleSelectRole = (nextRole) => {
    if (nextRole === selectedRole) return;
    setRoleState({
      role: nextRole,
      dir: getRoleFlipDirection(selectedRole, nextRole),
      hasSwitched: true,
    });
  };

  const handleRadioKeyDown = (e, currentIndex) => {
    let nextIndex = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % SIGNUP_ROLE_LIST.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIndex =
        (currentIndex - 1 + SIGNUP_ROLE_LIST.length) % SIGNUP_ROLE_LIST.length;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      handleSelectRole(SIGNUP_ROLE_LIST[nextIndex].key);
      radioRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <AuthSplitLayout
      leftOverlay={
        <RoleExplainerCard
          roleInfo={roleInfo}
          flipDirection={roleState.dir}
          hasSwitchedRole={roleState.hasSwitched}
        />
      }
    >
      <Card className="w-full rounded-3xl border border-emerald-200/80 bg-white py-7 shadow-xl shadow-emerald-950/5">
        <CardHeader className="space-y-2 border-b-0 pb-0">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200/80 px-3 py-0.5 text-xs font-semibold text-emerald-800">
              Role Selection
            </span>
            <Link
              to="/login"
              state={{ role: selectedRole }}
              className="text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-800 hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              Log In
            </Link>
          </div>

          <div className="pt-0.5">
            <CardTitle className="text-2xl font-bold tracking-tight text-emerald-900">
              Choose your role
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm font-normal text-gray-500 leading-relaxed mt-1">
              Pick Farmer, Customer, or Agri-Expert to create a new account or
              log in.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          <div
            role="radiogroup"
            aria-label="Select your account role"
            className="flex flex-col gap-3"
          >
            {SIGNUP_ROLE_LIST.map((role, index) => {
              const Icon = ROLE_ICONS[role.key] ?? ROLE_ICONS.FARMER;
              const isSelected = selectedRole === role.key;

              return (
                <button
                  key={role.key}
                  ref={(el) => {
                    radioRefs.current[index] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => handleSelectRole(role.key)}
                  onDoubleClick={() =>
                    navigate("/register", { state: { role: role.key } })
                  }
                  onKeyDown={(e) => handleRadioKeyDown(e, index)}
                  className={cn(
                    "group w-full flex items-start gap-3.5 rounded-2xl border p-3.5 sm:p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-1",
                    isSelected
                      ? "border-emerald-600 bg-emerald-50/75 ring-2 ring-emerald-600/20 shadow-xs"
                      : "border-emerald-200/80 bg-white hover:border-emerald-300 hover:bg-emerald-50/40"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-10 w-10 items-center justify-center rounded-xl shrink-0 transition-transform duration-200",
                      role.iconBgClass,
                      isSelected ? "scale-105" : "group-hover:scale-105"
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm sm:text-base font-bold text-emerald-950">
                        {role.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-1.5 w-1.5 rounded-full shrink-0",
                          role.dotClass
                        )}
                      />
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed mt-0.5">
                      {role.shortSummary}
                    </p>

                    {isSelected && (
                      <p className="lg:hidden mt-2 pt-2 border-t border-emerald-200/80 text-[11px] font-medium text-emerald-800">
                        Requires: {role.needs[1]}
                      </p>
                    )}
                  </div>

                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] shrink-0 transition-colors duration-200",
                      isSelected
                        ? "border-emerald-700 bg-emerald-700 text-white"
                        : "border-emerald-200 bg-white group-hover:border-emerald-400"
                    )}
                  >
                    {isSelected && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                </button>
              );
            })}
          </div>
        </CardContent>

        <CardFooter className="flex-col gap-2.5 border-t-0 pt-0">
          <CircleButton
            to="/register"
            state={{ role: selectedRole }}
            variant="primary"
            size="md"
            fullWidth
            rightIcon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
          >
            Register as {roleInfo.label}
          </CircleButton>

          <CircleButton
            to="/login"
            state={{ role: selectedRole }}
            variant="outline"
            size="md"
            fullWidth
          >
            Login as {roleInfo.label}
          </CircleButton>
        </CardFooter>
      </Card>
    </AuthSplitLayout>
  );
}

export default LoginSelection;
